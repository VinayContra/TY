const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Company = require("../models/company.model");
const mailService = require("../services/mail.services");
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";

// Company Registration
router.post("/register", async (req, res) => {
    try {
        const { companyName, email, password, contactPerson, companyDetails } = req.body;

        if (!companyName || !email || !password) {
            return res.status(400).json({ message: "Company name, email, and password are required" });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        // Validate password length
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        // Check if company already exists
        const existingCompany = await Company.findOne({ email });
        if (existingCompany) {
            return res.status(400).json({ message: "Company email already registered" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Generate verification token
        const verificationToken = jwt.sign({ email, purpose: 'email-verification' }, JWT_SECRET, {
            expiresIn: '24h',
        });
        const verificationTokenExpires = new Date();
        verificationTokenExpires.setHours(verificationTokenExpires.getHours() + 24);

        // Create company
        const newCompany = await Company.create({
            companyName,
            email,
            password: hashedPassword,
            contactPerson: contactPerson || {},
            companyDetails: companyDetails || {},
            emailVerification: {
                isVerified: false,
                verificationToken,
                verificationTokenExpires,
            },
        });

        // Send verification email
        await mailService.sendVerificationEmail(email, verificationToken, 'company', companyName);

        res.status(201).json({
            message: "Company registered successfully. Please check your email for verification.",
            company: {
                id: newCompany._id,
                companyName: newCompany.companyName,
                email: newCompany.email,
            },
        });
    } catch (error) {
        console.error("Company registration error:", error);
        res.status(500).json({ message: "Server error during registration" });
    }
});

// Company Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        // Find company
        const company = await Company.findOne({ email });
        if (!company) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Check if email is verified
        if (!company.emailVerification.isVerified) {
            return res.status(403).json({
                message: "Email not verified. Please verify your email first.",
                needsVerification: true,
            });
        }

        // Check if account is active
        if (!company.isActive) {
            return res.status(403).json({ message: "Company account is inactive. Please contact admin." });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, company.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: company._id, email: company.email, role: 'company' },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        // Set cookie
        res.cookie('companyToken', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.status(200).json({
            message: "Login successful",
            company: {
                id: company._id,
                companyName: company.companyName,
                email: company.email,
            },
            token,
        });
    } catch (error) {
        console.error("Company login error:", error);
        res.status(500).json({ message: "Server error during login" });
    }
});

// Company Logout
router.post("/logout", async (req, res) => {
    res.clearCookie('companyToken');
    res.status(200).json({ message: "Logout successful" });
});

// Verify Company Email
router.get("/verify-email", async (req, res) => {
    try {
        let { token } = req.query;

        if (!token) {
            return res.status(400).json({ message: "Verification token is required" });
        }

        // Decode URL-encoded token (in case it was encoded in the email link)
        token = decodeURIComponent(token);

        console.log("🔍 Verifying company email with token:", token.substring(0, 20) + "...");

        // Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
            console.log("✅ Token decoded successfully:", decoded.email);
        } catch (jwtError) {
            console.error("❌ JWT verification error:", jwtError.message);
            if (jwtError.name === 'JsonWebTokenError') {
                return res.status(400).json({ message: "Invalid verification token. Token is malformed." });
            }
            if (jwtError.name === 'TokenExpiredError') {
                return res.status(400).json({ message: "Verification token has expired. Please request a new one." });
            }
            return res.status(400).json({ message: "Invalid verification token" });
        }

        if (decoded.purpose !== 'email-verification') {
            console.error("❌ Invalid token purpose:", decoded.purpose);
            return res.status(400).json({ message: "Invalid token purpose" });
        }

        // Find company by email first
        const company = await Company.findOne({ email: decoded.email });
        
        if (!company) {
            console.error("❌ Company not found for email:", decoded.email);
            return res.status(404).json({ message: "Company not found" });
        }

        console.log("✅ Company found:", company.companyName);
        console.log("📋 Stored token:", company.emailVerification?.verificationToken?.substring(0, 20) + "...");
        console.log("📋 Received token:", token.substring(0, 20) + "...");

        // Check if email is already verified
        if (company.emailVerification.isVerified) {
            console.log("ℹ️ Email already verified");
            return res.status(200).json({ 
                message: "Email is already verified",
                alreadyVerified: true 
            });
        }

        // Check if token matches (case-insensitive comparison since tokens should match exactly)
        if (company.emailVerification.verificationToken !== token) {
            console.error("❌ Token mismatch!");
            console.error("Expected:", company.emailVerification.verificationToken);
            console.error("Received:", token);
            return res.status(400).json({ message: "Invalid verification token. Token does not match." });
        }

        // Check if token expired
        if (company.emailVerification.verificationTokenExpires && 
            new Date(company.emailVerification.verificationTokenExpires) < new Date()) {
            console.error("❌ Token expired");
            return res.status(400).json({ message: "Verification token has expired. Please request a new one." });
        }

        // Update verification status
        company.emailVerification.isVerified = true;
        company.emailVerification.verificationToken = undefined;
        company.emailVerification.verificationTokenExpires = undefined;
        await company.save();

        console.log("✅ Email verified successfully for:", company.email);
        res.status(200).json({ 
            message: "Email verified successfully",
            verified: true 
        });
    } catch (error) {
        console.error("❌ Email verification error:", error);
        res.status(500).json({ 
            message: "Server error during email verification",
            error: error.message 
        });
    }
});

// Resend Verification Email
router.post("/resend-verification", async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "Email is required" });
        }

        const company = await Company.findOne({ email });
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }

        if (company.emailVerification.isVerified) {
            return res.status(400).json({ message: "Email already verified" });
        }

        // Generate new verification token
        const verificationToken = jwt.sign({ email, purpose: 'email-verification' }, JWT_SECRET, {
            expiresIn: '24h',
        });
        const verificationTokenExpires = new Date();
        verificationTokenExpires.setHours(verificationTokenExpires.getHours() + 24);

        company.emailVerification.verificationToken = verificationToken;
        company.emailVerification.verificationTokenExpires = verificationTokenExpires;
        await company.save();

        // Send verification email
        await mailService.sendVerificationEmail(email, verificationToken, 'company', company.companyName);

        res.status(200).json({ message: "Verification email sent successfully" });
    } catch (error) {
        console.error("Resend verification error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

