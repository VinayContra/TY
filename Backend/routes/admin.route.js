const express = require("express");
const router = express.Router();
const verifyAdmin = require("../middleware/adminMiddleware");
const User = require("../models/student.user");
const UserPhase = require("../models/student.course");
const OTP = require("../models/otp.model");

// ============= ADMIN AUTHENTICATION =============

// Admin login (uses same login route, but check role after login)
// For now, we'll use a separate admin login endpoint

// ============= ADMIN DASHBOARD ROUTES =============

// Get dashboard statistics
router.get("/dashboard/stats", verifyAdmin, async (req, res) => {
    try {
        // Get total users
        const totalUsers = await User.countDocuments({ role: 'student' });

        // Get verified users
        const verifiedUsers = await User.countDocuments({
            role: 'student',
            'emailVerification.isVerified': true,
        });

        // Get users with complete student info
        const usersWithInfo = await User.countDocuments({
            role: 'student',
            'studentInfo.name': { $exists: true, $ne: '' },
            'studentInfo.collegeName': { $exists: true, $ne: '' },
        });

        // Get enrolled users (users with phases)
        const enrolledUsers = await UserPhase.countDocuments();

        // Get users created in last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const recentUsers = await User.countDocuments({
            role: 'student',
            createdAt: { $gte: thirtyDaysAgo },
        });

        res.status(200).json({
            totalUsers,
            verifiedUsers,
            unverifiedUsers: totalUsers - verifiedUsers,
            usersWithInfo,
            usersWithoutInfo: totalUsers - usersWithInfo,
            enrolledUsers,
            recentUsers,
        });
    } catch (err) {
        console.error("Error fetching dashboard stats:", err);
        res.status(500).json({ message: "Failed to fetch dashboard statistics." });
    }
});

// Get all users (paginated)
router.get("/users", verifyAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";
        const filter = req.query.filter || "all"; // all, verified, unverified, enrolled

        const skip = (page - 1) * limit;

        // Build query
        let query = { role: 'student' };

        // Search by email or name
        if (search) {
            query.$or = [
                { 'manualLogin.email': { $regex: search, $options: 'i' } },
                { 'googleInfo.email': { $regex: search, $options: 'i' } },
                { 'studentInfo.name': { $regex: search, $options: 'i' } },
            ];
        }

        // Apply filters
        if (filter === 'verified') {
            query['emailVerification.isVerified'] = true;
        } else if (filter === 'unverified') {
            query['emailVerification.isVerified'] = false;
        } else if (filter === 'enrolled') {
            const enrolledUserIds = await UserPhase.distinct('userId');
            query._id = { $in: enrolledUserIds };
        }

        // Get users
        const users = await User.find(query)
            .select('-password -manualLogin.password')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean();

        // Get total count
        const total = await User.countDocuments(query);

        // Enrich users with enrollment info
        const enrichedUsers = await Promise.all(
            users.map(async (user) => {
                const userPhase = await UserPhase.findOne({ userId: user._id });
                return {
                    ...user,
                    isEnrolled: !!userPhase,
                    enrolledPhases: userPhase ? userPhase.phases.length : 0,
                };
            })
        );

        res.status(200).json({
            users: enrichedUsers,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (err) {
        console.error("Error fetching users:", err);
        res.status(500).json({ message: "Failed to fetch users." });
    }
});

// Get user details
router.get("/users/:userId", verifyAdmin, async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId).select('-password -manualLogin.password');
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        // Get user's phases/enrollments
        const userPhase = await UserPhase.findOne({ userId: userId });

        res.status(200).json({
            user,
            enrollments: userPhase || null,
        });
    } catch (err) {
        console.error("Error fetching user details:", err);
        res.status(500).json({ message: "Failed to fetch user details." });
    }
});

// Delete user
router.delete("/users/:userId", verifyAdmin, async (req, res) => {
    try {
        const { userId } = req.params;

        // Prevent deleting admin users
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        if (user.role === 'admin') {
            return res.status(403).json({ message: "Cannot delete admin users." });
        }

        // Delete user
        await User.findByIdAndDelete(userId);

        // Delete user's phases
        await UserPhase.deleteMany({ userId: userId });

        // Delete user's OTPs
        const userEmail = user.manualLogin?.email || user.googleInfo?.email;
        if (userEmail) {
            await OTP.deleteMany({ email: userEmail });
        }

        res.status(200).json({ message: "User deleted successfully." });
    } catch (err) {
        console.error("Error deleting user:", err);
        res.status(500).json({ message: "Failed to delete user." });
    }
});

// Get all enrollments
router.get("/enrollments", verifyAdmin, async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const enrollments = await UserPhase.find()
            .populate('userId', 'manualLogin.email googleInfo.email studentInfo.name')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean();

        const total = await UserPhase.countDocuments();

        res.status(200).json({
            enrollments,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (err) {
        console.error("Error fetching enrollments:", err);
        res.status(500).json({ message: "Failed to fetch enrollments." });
    }
});

// Get analytics
router.get("/analytics", verifyAdmin, async (req, res) => {
    try {
        // User growth over time
        const userGrowth = await User.aggregate([
            {
                $match: { role: 'student' },
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' },
                    },
                    count: { $sum: 1 },
                },
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1 },
            },
        ]);

        // Enrollment statistics by phase
        const phaseStats = await UserPhase.aggregate([
            {
                $unwind: '$phases',
            },
            {
                $group: {
                    _id: '$phases.id',
                    count: { $sum: 1 },
                    title: { $first: '$phases.title' },
                },
            },
            {
                $sort: { '_id': 1 },
            },
        ]);

        // Verification rate
        const verificationRate = await User.aggregate([
            {
                $match: { role: 'student' },
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: 1 },
                    verified: {
                        $sum: {
                            $cond: [{ $eq: ['$emailVerification.isVerified', true] }, 1, 0],
                        },
                    },
                },
            },
        ]);

        res.status(200).json({
            userGrowth,
            phaseStats,
            verificationRate: verificationRate[0] || { total: 0, verified: 0 },
        });
    } catch (err) {
        console.error("Error fetching analytics:", err);
        res.status(500).json({ message: "Failed to fetch analytics." });
    }
});

module.exports = router;

