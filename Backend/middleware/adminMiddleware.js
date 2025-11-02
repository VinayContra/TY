const jwt = require("jsonwebtoken");
const User = require("../models/student.user");

const JWT_SECRET = process.env.JWT_SECRET || "mysecretkey";

const verifyAdmin = async (req, res, next) => {
    try {
        // Get token from cookie
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({ message: "Access denied. No token provided." });
        }

        // Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, JWT_SECRET);
        } catch (tokenError) {
            return res.status(401).json({ message: "Invalid or expired token." });
        }

        // Find user
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "User not found." });
        }

        // Check if user is admin
        if (user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin privileges required." });
        }

        // Attach user to request
        req.user = user;
        req.admin = user;

        next();
    } catch (err) {
        console.error("Error in admin middleware:", err);
        res.status(500).json({ message: "Server error in authentication." });
    }
};

module.exports = verifyAdmin;

