const express = require("express");
const router = express.Router();
const UserPhase = require("../models/student.course");
const verifyUser = require("../middleware/authMiddleware");

// ✅ Set or update user's phases
router.post("/set-phases", verifyUser, async (req, res) => {
    try {
        const userId = req.user._id; // from verifyUser middleware
        const { phases } = req.body; // array of phase objects

        console.log("setpahases requets came");
        if (!Array.isArray(phases) || phases.length === 0) {
            return res.status(400).json({ message: "Phases data is required" });
        }

        // Check if user already has phases saved
        let userPhase = await UserPhase.findOne({ userId });

        if (userPhase) {
            return res.status(400).json({
                message: "Phases already exist for this user. Cannot set again.",
            });
        } else {
            // Create new entry for user
            userPhase = await UserPhase.create({ userId, phases });
        }

        res.status(200).json({
            message: "Phases saved successfully",
            userPhase,
        });
    } catch (error) {
        console.error("Error saving phases:", error);
        res.status(500).json({ message: "Failed to save phases" });
    }
});

// ✅ Get all phases for logged-in user
router.get("/get-phases", verifyUser, async (req, res) => {
    try {
        const userId = req.user._id;
        const userPhase = await UserPhase.findOne({ userId });

        if (!userPhase) {
            return res.status(404).json({ message: "No phases found for this user" });
        }

        res.status(200).json(userPhase);
    } catch (error) {
        console.error("Error fetching phases:", error);
        res.status(500).json({ message: "Failed to fetch phases" });
    }
});

module.exports = router;
