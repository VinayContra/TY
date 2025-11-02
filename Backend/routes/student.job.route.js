const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const verifyUser = require("../middleware/authMiddleware");
const Job = require("../models/job.model");
const Application = require("../models/application.model");
const InterviewSchedule = require("../models/interviewSchedule.model");
const UserPhase = require("../models/student.course");
const router = express.Router();

// Ensure uploads folder exists for resumes
const uploadDir = path.join(__dirname, "../uploads/resumes");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage for resume files
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowedTypes = /pdf|doc|docx/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new Error('Only PDF, DOC, and DOCX files are allowed!'));
        }
    },
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Get all active jobs (for browsing)
router.get("/browse", verifyUser, async (req, res) => {
    try {
        const { page = 1, limit = 10, jobType, location, search } = req.query;

        const query = { status: 'active' };
        if (jobType) query.jobType = jobType;
        if (location) query.location = { $regex: location, $options: 'i' };
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

        // Only show jobs where deadline hasn't passed
        query.applicationDeadline = { $gte: new Date() };

        const jobs = await Job.find(query)
            .populate('companyId', 'companyName companyDetails.location companyDetails.industry')
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Job.countDocuments(query);

        res.status(200).json({
            jobs,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total,
        });
    } catch (error) {
        console.error("Browse jobs error:", error);
        res.status(500).json({ message: "Server error fetching jobs" });
    }
});

// Get single job details
router.get("/:jobId", verifyUser, async (req, res) => {
    try {
        const { jobId } = req.params;
        const studentId = req.user._id;

        const job = await Job.findById(jobId)
            .populate('companyId', 'companyName companyDetails contactPerson');

        if (!job || job.status !== 'active') {
            return res.status(404).json({ message: "Job not found or not active" });
        }

        // Check if student has already applied
        const existingApplication = await Application.findOne({ studentId, jobId });

        // Check if student meets criteria
        const student = req.user;
        const studentPhases = await UserPhase.find({ userId: studentId });

        const criteriaCheck = checkJobCriteria(student, studentPhases, job.requirements);

        res.status(200).json({
            job,
            hasApplied: !!existingApplication,
            applicationId: existingApplication?._id,
            applicationStatus: existingApplication?.status,
            meetsCriteria: criteriaCheck.meetsCriteria,
            criteriaDetails: criteriaCheck.details,
        });
    } catch (error) {
        console.error("Get job error:", error);
        res.status(500).json({ message: "Server error fetching job" });
    }
});

// Helper function to check if student meets job criteria
function checkJobCriteria(student, studentPhases, requirements) {
    const details = {
        semester: { required: requirements.minSemester, student: parseInt(student.studentInfo.semester) || 0, met: true },
        branch: { required: requirements.requiredBranch || [], student: student.studentInfo.branch || '', met: true },
        skills: { required: requirements.requiredSkills || [], student: [], met: true }, // You might want to get skills from student profile
        cgpa: { required: requirements.minCGPA, student: null, met: true }, // CGPA might be in student profile
        phases: { required: requirements.requiredPhases || [], student: studentPhases.map(p => p.phaseName), met: true },
    };

    // Check semester
    if (requirements.minSemester && details.semester.student < requirements.minSemester) {
        details.semester.met = false;
    }

    // Check branch
    if (requirements.requiredBranch && requirements.requiredBranch.length > 0) {
        if (!requirements.requiredBranch.includes(details.branch.student)) {
            details.branch.met = false;
        }
    }

    // Check phases (simplified - you might need to check phase completion status)
    if (requirements.requiredPhases && requirements.requiredPhases.length > 0) {
        const completedPhases = studentPhases.filter(p => p.isCompleted).map(p => p.phaseName);
        const allRequiredMet = requirements.requiredPhases.every(reqPhase =>
            completedPhases.some(compPhase => compPhase.includes(reqPhase))
        );
        if (!allRequiredMet) {
            details.phases.met = false;
        }
    }

    const meetsCriteria = Object.values(details).every(d => d.met);

    return { meetsCriteria, details };
}

// Apply for a job
router.post("/:jobId/apply", verifyUser, upload.single("resume"), async (req, res) => {
    try {
        const { jobId } = req.params;
        const studentId = req.user._id;
        const { coverLetter } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: "Resume file is required" });
        }

        // Check if job exists and is active
        const job = await Job.findById(jobId);
        if (!job || job.status !== 'active') {
            return res.status(404).json({ message: "Job not found or not accepting applications" });
        }

        // Check if deadline has passed
        if (new Date(job.applicationDeadline) < new Date()) {
            return res.status(400).json({ message: "Application deadline has passed" });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({ studentId, jobId });
        if (existingApplication) {
            return res.status(400).json({ message: "You have already applied for this job" });
        }

        // Check criteria
        const studentPhases = await UserPhase.find({ userId: studentId });
        const criteriaCheck = checkJobCriteria(req.user, studentPhases, job.requirements);

        if (!criteriaCheck.meetsCriteria) {
            return res.status(403).json({
                message: "You don't meet the required criteria for this job",
                criteriaDetails: criteriaCheck.details,
            });
        }

        // Create application
        const application = await Application.create({
            studentId,
            jobId,
            companyId: job.companyId,
            resume: `/uploads/resumes/${req.file.filename}`,
            coverLetter: coverLetter || '',
            matchedCriteria: criteriaCheck.details,
        });

        // Update job's total applications count
        await Job.findByIdAndUpdate(jobId, { $inc: { totalApplications: 1 } });

        res.status(201).json({
            message: "Application submitted successfully",
            application,
        });
    } catch (error) {
        console.error("Apply job error:", error);
        res.status(500).json({ message: "Server error submitting application" });
    }
});

// Get student's applications
router.get("/applications/my", verifyUser, async (req, res) => {
    try {
        const studentId = req.user._id;
        const { status, page = 1, limit = 10 } = req.query;

        const query = { studentId };
        if (status) query.status = status;

        const applications = await Application.find(query)
            .populate('jobId', 'title location jobType companyId')
            .populate('companyId', 'companyName')
            .sort({ appliedAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Application.countDocuments(query);

        res.status(200).json({
            applications,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total,
        });
    } catch (error) {
        console.error("Get applications error:", error);
        res.status(500).json({ message: "Server error fetching applications" });
    }
});

// Get upcoming interview schedules for student
router.get("/schedules/upcoming", verifyUser, async (req, res) => {
    try {
        const studentId = req.user._id;
        const { page = 1, limit = 10 } = req.query;

        const schedules = await InterviewSchedule.find({
            studentId,
            status: 'scheduled',
            scheduledDate: { $gte: new Date() },
        })
            .populate('companyId', 'companyName contactPerson')
            .populate('jobId', 'title location')
            .sort({ scheduledDate: 1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await InterviewSchedule.countDocuments({
            studentId,
            status: 'scheduled',
            scheduledDate: { $gte: new Date() },
        });

        res.status(200).json({
            schedules,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total,
        });
    } catch (error) {
        console.error("Get schedules error:", error);
        res.status(500).json({ message: "Server error fetching schedules" });
    }
});

// Get all interview schedules for student (including past)
router.get("/schedules/all", verifyUser, async (req, res) => {
    try {
        const studentId = req.user._id;
        const { status, page = 1, limit = 10 } = req.query;

        const query = { studentId };
        if (status) query.status = status;

        const schedules = await InterviewSchedule.find(query)
            .populate('companyId', 'companyName contactPerson')
            .populate('jobId', 'title location')
            .sort({ scheduledDate: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await InterviewSchedule.countDocuments(query);

        res.status(200).json({
            schedules,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total,
        });
    } catch (error) {
        console.error("Get schedules error:", error);
        res.status(500).json({ message: "Server error fetching schedules" });
    }
});

module.exports = router;

