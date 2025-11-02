const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const verifyUser = require("../middleware/authMiddleware");
const User = require("../models/student.user"); // Mongoose User model
const OTP = require("../models/otp.model"); // OTP model
const mailService = require("../services/mail.services");
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";

// Helper function to find user by email (handles both nested and flat structures)
async function findUserByEmail(email) {
    // Try flat structure first (for backward compatibility)
    let user = await User.findOne({ email });
    
    // If not found, try nested structure
    if (!user) {
        user = await User.findOne({ "manualLogin.email": email });
    }
    
    // Also check Google login email
    if (!user) {
        user = await User.findOne({ "googleInfo.email": email });
    }
    
    return user;
}


router.post("/register", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ message: "Email and password required" });

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        // Validate password length
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        // Check if email exists in any structure
        let existingUser;
        try {
            existingUser = await findUserByEmail(email);
        } catch (dbError) {
            console.error("Database error checking existing user:", dbError);
            return res.status(500).json({ message: "Database error. Please try again." });
        }

        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // Hash password
        let hashedPassword;
        try {
            hashedPassword = await bcrypt.hash(password, 10);
        } catch (hashError) {
            console.error("Error hashing password:", hashError);
            return res.status(500).json({ message: "Error processing password. Please try again." });
        }

        // Generate verification token
        let verificationToken;
        let verificationTokenExpires;
        try {
            verificationToken = jwt.sign({ email: email, purpose: 'email-verification' }, JWT_SECRET, {
                expiresIn: '24h',
            });
            verificationTokenExpires = new Date();
            verificationTokenExpires.setHours(verificationTokenExpires.getHours() + 24);
        } catch (tokenError) {
            console.error("Error generating verification token:", tokenError);
            return res.status(500).json({ message: "Error generating verification token. Please try again." });
        }

        // Create user
        let newUser;
        try {
            newUser = await User.create({
                manualLogin: {
                    email: email,
                    password: hashedPassword,
                },
                emailVerification: {
                    isVerified: false,
                    verificationToken: verificationToken,
                    verificationTokenExpires: verificationTokenExpires,
                },
            });
        } catch (createError) {
            console.error("Error creating user:", createError);
            
            // Check for duplicate key error
            if (createError.code === 11000) {
                return res.status(400).json({ message: "Email already registered" });
            }
            
            return res.status(500).json({ 
                message: "Error creating user account. Please try again.",
                error: process.env.NODE_ENV === 'development' ? createError.message : undefined
            });
        }

        // Send verification email (non-blocking - registration succeeds even if email fails)
        try {
            await mailService.sendVerificationEmail(email, verificationToken);
            console.log(`✅ Verification email sent to ${email}`);
        } catch (emailError) {
            console.error("⚠️ Error sending verification email:", emailError.message || emailError);
            // Still return success - user can request resend later
            // Registration should not fail just because email sending failed
        }

        res.status(201).json({
            message: "User registered successfully. Please check your email to verify your account.",
            user: { id: newUser._id, email: email },
            requiresVerification: true,
        });
    } catch (err) {
        console.error("Unexpected error in registration:", err);
        res.status(500).json({ 
            message: "Server error. Please try again later.",
            error: process.env.NODE_ENV === 'development' ? err.message : undefined
        });
    }
});


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ message: "Email and password required" });

        // Find user by email (handles multiple structures)
        const user = await findUserByEmail(email);
        if (!user) return res.status(400).json({ message: "User not found" });

        // Get password from appropriate structure
        const userPassword = user.password || user.manualLogin?.password;
        if (!userPassword) {
            return res.status(400).json({ 
                message: "This email is registered with Google. Please use Google login." 
            });
        }

        const isMatch = await bcrypt.compare(password, userPassword);
        if (!isMatch)
            return res.status(400).json({ message: "Invalid credentials" });

        // Check email verification for manual login users (but skip for admin users)
        // Admins are trusted users, so they can login even without email verification
        const isAdmin = user.role === 'admin';
        if (!isAdmin) {
            const isVerified = user.emailVerification?.isVerified !== false; // Default to true for Google users or unset
            if (user.manualLogin?.email && !isVerified) {
                return res.status(403).json({ 
                    message: "Please verify your email before logging in. Check your inbox for the verification link.",
                    requiresVerification: true,
                });
            }
        }

        // Get email from appropriate structure
        const userEmail = user.email || user.manualLogin?.email || user.googleInfo?.email;

        const token = jwt.sign({ id: user._id, email: userEmail }, JWT_SECRET, {
            expiresIn: "7d",
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // true in production with HTTPS
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.json({
            message: "Login successful",
            user: { id: user._id, email: userEmail },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});


router.post("/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "lax",
        secure: false, // not using env, so keep it fixed to false
    });

    return res.status(200).json({ message: "Logged out successfully" });
});



router.get("/profile", verifyUser, (req, res) => {
    res.json({
        message: "Profile fetched successfully",
        user: req.user,
    });
});

router.get("/not-set-info", verifyUser, async (req, res) => {
    try {
        // If the user was just created (handled during Google signup)
        if (req.isNewlyCreated) {
            return res.json({ redirect: "studentInfo" });
        }

        const { studentInfo, usernameInfo } = req.user;

        const isStudentInfoIncomplete =
            !studentInfo ||
            !studentInfo.name ||
            !studentInfo.collegeName ||
            !studentInfo.semester ||
            !studentInfo.branch;

        const isUsernameEmpty = !usernameInfo || !usernameInfo.username;

        if (isStudentInfoIncomplete || isUsernameEmpty) {
            return res.json({ redirect: "studentInfo" });
        }

        return res.json({ redirect: "dashboard" });

    } catch (err) {
        console.error("Error in not-set-info:", err);
        return res.status(500).json({ redirect: "login" });
    }
});

// ============= FORGOT PASSWORD ROUTES =============

// Request OTP for password reset
router.post("/forgot-password", async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        // Find user by email
        const user = await findUserByEmail(email);
        if (!user) {
            // Don't reveal if user exists for security
            return res.status(200).json({ 
                message: "If the email exists, an OTP has been sent." 
            });
        }

        // Get user email from appropriate structure
        const userEmail = email;

        // Check if there's a recent OTP request (rate limiting)
        const recentOTP = await OTP.findOne({
            email: userEmail,
            purpose: 'password-reset',
            isUsed: false,
            expiresAt: { $gt: new Date() }
        }).sort({ createdAt: -1 });

        // Rate limiting: prevent too many requests (max 1 per minute)
        if (recentOTP && (new Date() - recentOTP.createdAt) < 60000) {
            return res.status(429).json({ 
                message: "Please wait before requesting another OTP. Try again in a minute." 
            });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Set expiration to 10 minutes from now
        const expiresAt = new Date();
        expiresAt.setMinutes(expiresAt.getMinutes() + 10);

        // Save OTP to database
        await OTP.create({
            email: userEmail,
            otp: otp,
            purpose: 'password-reset',
            expiresAt: expiresAt,
            isUsed: false,
            attempts: 0,
        });

        // Send OTP via email
        try {
            await mailService.sendOTPEmail(userEmail, otp, 'password-reset');
        } catch (emailError) {
            console.error("Error sending OTP email:", emailError);
            // Still return success to user for security (don't reveal email issues)
        }

        res.status(200).json({ 
            message: "If the email exists, an OTP has been sent to your email." 
        });
    } catch (err) {
        console.error("Error in forgot-password:", err);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
});

// Verify OTP
router.post("/verify-otp", async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ message: "Email and OTP are required" });
        }

        // Find valid OTP
        const otpRecord = await OTP.findOne({
            email: email,
            otp: otp,
            purpose: 'password-reset',
            isUsed: false,
            expiresAt: { $gt: new Date() }
        }).sort({ createdAt: -1 });

        if (!otpRecord) {
            // Find if OTP exists but is expired or invalid
            const expiredOTP = await OTP.findOne({
                email: email,
                purpose: 'password-reset',
                isUsed: false,
            }).sort({ createdAt: -1 });

            if (expiredOTP && expiredOTP.expiresAt <= new Date()) {
                return res.status(400).json({ message: "OTP has expired. Please request a new one." });
            }

            // Increment attempts if OTP exists but is wrong
            if (expiredOTP) {
                expiredOTP.attempts += 1;
                await expiredOTP.save();

                // Block after 5 failed attempts
                if (expiredOTP.attempts >= 5) {
                    await OTP.updateMany(
                        { email: email, purpose: 'password-reset', isUsed: false },
                        { isUsed: true }
                    );
                    return res.status(429).json({ 
                        message: "Too many failed attempts. Please request a new OTP." 
                    });
                }
            }

            return res.status(400).json({ message: "Invalid OTP. Please check and try again." });
        }

        // Mark OTP as used
        otpRecord.isUsed = true;
        await otpRecord.save();

        // Generate a temporary token for password reset (valid for 15 minutes)
        const resetToken = jwt.sign(
            { email: email, purpose: 'password-reset' },
            JWT_SECRET,
            { expiresIn: '15m' }
        );

        res.status(200).json({
            message: "OTP verified successfully",
            resetToken: resetToken,
        });
    } catch (err) {
        console.error("Error in verify-otp:", err);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
});

// Reset password with reset token
router.post("/reset-password", async (req, res) => {
    try {
        const { resetToken, newPassword } = req.body;

        if (!resetToken || !newPassword) {
            return res.status(400).json({ message: "Reset token and new password are required" });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        // Verify reset token
        let decoded;
        try {
            decoded = jwt.verify(resetToken, JWT_SECRET);
        } catch (tokenError) {
            return res.status(400).json({ message: "Invalid or expired reset token. Please request a new OTP." });
        }

        if (decoded.purpose !== 'password-reset') {
            return res.status(400).json({ message: "Invalid token purpose" });
        }

        const { email } = decoded;

        // Find user
        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password (handle both structures)
        if (user.manualLogin) {
            user.manualLogin.password = hashedPassword;
        } else {
            // For backward compatibility
            user.password = hashedPassword;
        }
        await user.save();

        // Invalidate all OTPs for this email and purpose
        await OTP.updateMany(
            { email: email, purpose: 'password-reset', isUsed: false },
            { isUsed: true }
        );

        res.status(200).json({
            message: "Password reset successfully. You can now login with your new password.",
        });
    } catch (err) {
        console.error("Error in reset-password:", err);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
});

// ============= EMAIL VERIFICATION ROUTES =============

// Verify email with token
router.get("/verify-email", async (req, res) => {
    try {
        const { token } = req.query;

        if (!token) {
            return res.status(400).json({ message: "Verification token is required" });
        }

        // Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (tokenError) {
            return res.status(400).json({ message: "Invalid or expired verification token." });
        }

        if (decoded.purpose !== 'email-verification') {
            return res.status(400).json({ message: "Invalid token purpose" });
        }

        const { email } = decoded;

        // Find user
        const user = await findUserByEmail(email);
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        // Check if already verified
        if (user.emailVerification?.isVerified) {
            return res.status(200).json({ 
                message: "Email already verified. You can now login.",
                alreadyVerified: true,
            });
        }

        // Check if token matches and is not expired
        if (user.emailVerification?.verificationToken !== token) {
            return res.status(400).json({ message: "Invalid verification token." });
        }

        if (user.emailVerification?.verificationTokenExpires && 
            new Date(user.emailVerification.verificationTokenExpires) < new Date()) {
            return res.status(400).json({ 
                message: "Verification token has expired. Please request a new verification email.",
                expired: true,
            });
        }

        // Mark email as verified
        user.emailVerification.isVerified = true;
        user.emailVerification.verificationToken = undefined;
        user.emailVerification.verificationTokenExpires = undefined;
        await user.save();

        res.status(200).json({
            message: "Email verified successfully! You can now login.",
            verified: true,
        });
    } catch (err) {
        console.error("Error in verify-email:", err);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
});

// Resend verification email
router.post("/resend-verification", async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        // Find user
        const user = await findUserByEmail(email);
        if (!user) {
            // Don't reveal if user exists for security
            return res.status(200).json({ 
                message: "If the email exists and is not verified, a verification email has been sent." 
            });
        }

        // Check if already verified
        if (user.emailVerification?.isVerified) {
            return res.status(200).json({ 
                message: "Email is already verified. You can login.",
                alreadyVerified: true,
            });
        }

        // Check rate limiting (max 1 per 5 minutes)
        if (user.emailVerification?.verificationTokenExpires) {
            const timeSinceLastRequest = new Date() - new Date(user.emailVerification.verificationTokenExpires);
            if (timeSinceLastRequest < 5 * 60 * 1000) { // 5 minutes
                return res.status(429).json({ 
                    message: "Please wait before requesting another verification email. Try again in a few minutes." 
                });
            }
        }

        // Generate new verification token
        const verificationToken = jwt.sign(
            { email: email, purpose: 'email-verification' },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Set expiration date (24 hours from now)
        const verificationTokenExpires = new Date();
        verificationTokenExpires.setHours(verificationTokenExpires.getHours() + 24);

        // Update user
        user.emailVerification.verificationToken = verificationToken;
        user.emailVerification.verificationTokenExpires = verificationTokenExpires;
        await user.save();

        // Send verification email
        try {
            await mailService.sendVerificationEmail(email, verificationToken);
        } catch (emailError) {
            console.error("Error sending verification email:", emailError);
            // Still return success for security
        }

        res.status(200).json({ 
            message: "If the email exists and is not verified, a verification email has been sent." 
        });
    } catch (err) {
        console.error("Error in resend-verification:", err);
        res.status(500).json({ message: "Server error. Please try again later." });
    }
});

module.exports = router;
