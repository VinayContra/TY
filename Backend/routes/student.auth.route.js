const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const verifyUser = require("../middleware/authMiddleware");
const User = require("../models/student.user"); // Mongoose User model
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";


router.post("/register", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ message: "Email and password required" });

        const existingUser = await User.findOne({ email });
        if (existingUser)
            return res.status(400).json({ message: "Email already registered" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            message: "User registered successfully",
            user: { id: newUser._id, email: newUser.email },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ message: "Email and password required" });

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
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
            user: { id: user._id, email: user.email },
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


module.exports = router;
