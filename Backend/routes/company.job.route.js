const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const verifyCompany = require("../middleware/companyMiddleware");
const Company = require("../models/company.model");
const Job = require("../models/job.model");
const Application = require("../models/application.model");
const InterviewSchedule = require("../models/interviewSchedule.model");
const router = express.Router();

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "../uploads/job-descriptions");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage for job description files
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

// Create a new job posting
router.post("/create", verifyCompany, upload.single("jobDescriptionFile"), async (req, res) => {
    try {
        const companyId = req.company._id;
        const {
            title,
            description,
            requirements,
            jobType,
            location,
            salaryRange,
            applicationDeadline,
            interviewDate,
        } = req.body;

        if (!title || !description || !jobType || !location || !applicationDeadline) {
            return res.status(400).json({ message: "Required fields missing" });
        }

        // Parse requirements if it's a string
        let parsedRequirements = requirements;
        if (typeof requirements === 'string') {
            try {
                parsedRequirements = JSON.parse(requirements);
            } catch (e) {
                parsedRequirements = {};
            }
        }

        // Parse salaryRange if it's a string
        let parsedSalaryRange = salaryRange;
        if (typeof salaryRange === 'string') {
            try {
                parsedSalaryRange = JSON.parse(salaryRange);
            } catch (e) {
                parsedSalaryRange = {};
            }
        }

        const jobData = {
            companyId,
            title,
            description,
            requirements: parsedRequirements || {},
            jobType,
            location,
            salaryRange: parsedSalaryRange || {},
            applicationDeadline: new Date(applicationDeadline),
        };

        if (interviewDate) {
            jobData.interviewDate = new Date(interviewDate);
        }

        // Handle job description file upload
        if (req.file) {
            jobData.jobDescriptionFile = `/uploads/job-descriptions/${req.file.filename}`;
        }

        const newJob = await Job.create(jobData);

        res.status(201).json({
            message: "Job posted successfully",
            job: newJob,
        });
    } catch (error) {
        console.error("Create job error:", error);
        res.status(500).json({ message: "Server error creating job" });
    }
});

// Get all jobs posted by the company
router.get("/my-jobs", verifyCompany, async (req, res) => {
    try {
        const companyId = req.company._id;
        const { status, page = 1, limit = 10 } = req.query;

        const query = { companyId };
        if (status) {
            query.status = status;
        }

        const jobs = await Job.find(query)
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('companyId', 'companyName email');

        const total = await Job.countDocuments(query);

        res.status(200).json({
            jobs,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total,
        });
    } catch (error) {
        console.error("Get jobs error:", error);
        res.status(500).json({ message: "Server error fetching jobs" });
    }
});

// Get single job with applications
router.get("/:jobId", verifyCompany, async (req, res) => {
    try {
        const { jobId } = req.params;
        const companyId = req.company._id;

        const job = await Job.findOne({ _id: jobId, companyId })
            .populate('companyId', 'companyName email');

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        // Get applications for this job
        const applications = await Application.find({ jobId })
            .populate('studentId', 'studentInfo googleInfo emailVerification')
            .sort({ appliedAt: -1 });

        res.status(200).json({
            job,
            applications,
        });
    } catch (error) {
        console.error("Get job error:", error);
        res.status(500).json({ message: "Server error fetching job" });
    }
});

// Update a job posting
router.put("/:jobId", verifyCompany, upload.single("jobDescriptionFile"), async (req, res) => {
    try {
        const { jobId } = req.params;
        const companyId = req.company._id;

        const job = await Job.findOne({ _id: jobId, companyId });
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        // Parse requirements and salaryRange if strings
        if (req.body.requirements && typeof req.body.requirements === 'string') {
            try {
                req.body.requirements = JSON.parse(req.body.requirements);
            } catch (e) {}
        }
        if (req.body.salaryRange && typeof req.body.salaryRange === 'string') {
            try {
                req.body.salaryRange = JSON.parse(req.body.salaryRange);
            } catch (e) {}
        }

        // Update job fields
        Object.keys(req.body).forEach(key => {
            if (req.body[key] !== undefined && key !== 'jobDescriptionFile') {
                if (key === 'applicationDeadline' || key === 'interviewDate') {
                    job[key] = new Date(req.body[key]);
                } else {
                    job[key] = req.body[key];
                }
            }
        });

        // Handle new file upload
        if (req.file) {
            // Delete old file if exists
            if (job.jobDescriptionFile) {
                const oldFilePath = path.join(__dirname, "..", job.jobDescriptionFile);
                if (fs.existsSync(oldFilePath)) {
                    fs.unlinkSync(oldFilePath);
                }
            }
            job.jobDescriptionFile = `/uploads/job-descriptions/${req.file.filename}`;
        }

        await job.save();

        res.status(200).json({
            message: "Job updated successfully",
            job,
        });
    } catch (error) {
        console.error("Update job error:", error);
        res.status(500).json({ message: "Server error updating job" });
    }
});

// Delete a job posting
router.delete("/:jobId", verifyCompany, async (req, res) => {
    try {
        const { jobId } = req.params;
        const companyId = req.company._id;

        const job = await Job.findOne({ _id: jobId, companyId });
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        // Delete associated file if exists
        if (job.jobDescriptionFile) {
            const filePath = path.join(__dirname, "..", job.jobDescriptionFile);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        // Delete job and related applications
        await Job.deleteOne({ _id: jobId });
        await Application.deleteMany({ jobId });

        res.status(200).json({ message: "Job deleted successfully" });
    } catch (error) {
        console.error("Delete job error:", error);
        res.status(500).json({ message: "Server error deleting job" });
    }
});

// Get applications for all jobs
router.get("/applications/all", verifyCompany, async (req, res) => {
    try {
        const companyId = req.company._id;
        const { status, jobId, page = 1, limit = 10 } = req.query;

        const query = { companyId };
        if (status) query.status = status;
        if (jobId) query.jobId = jobId;

        const applications = await Application.find(query)
            .populate('studentId', 'studentInfo googleInfo emailVerification')
            .populate('jobId', 'title location jobType')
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

// Update application status (shortlist, reject, select)
router.put("/applications/:applicationId/status", verifyCompany, async (req, res) => {
    try {
        const { applicationId } = req.params;
        const { status, rejectionReason, failureReason } = req.body;
        const companyId = req.company._id;

        if (!status || !['pending', 'under_review', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const application = await Application.findOne({ _id: applicationId, companyId });
        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        application.status = status;
        application.reviewedAt = new Date();

        if (status === 'rejected') {
            application.rejectionReason = rejectionReason || 'Not selected';
            application.isFailed = true;
            application.failureReason = failureReason || rejectionReason || 'Not selected';
        }

        if (status === 'selected') {
            // Update job's selected count
            await Job.findByIdAndUpdate(application.jobId, { $inc: { selectedCount: 1 } });
        }

        await application.save();

        res.status(200).json({
            message: "Application status updated successfully",
            application,
        });
    } catch (error) {
        console.error("Update application status error:", error);
        res.status(500).json({ message: "Server error updating application status" });
    }
});

// Get failed/rejected applications for analytics
router.get("/applications/failed", verifyCompany, async (req, res) => {
    try {
        const companyId = req.company._id;
        const { page = 1, limit = 10 } = req.query;

        const applications = await Application.find({
            companyId,
            isFailed: true,
        })
            .populate('studentId', 'studentInfo googleInfo')
            .populate('jobId', 'title')
            .sort({ reviewedAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Application.countDocuments({ companyId, isFailed: true });

        res.status(200).json({
            failedApplications: applications,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total,
        });
    } catch (error) {
        console.error("Get failed applications error:", error);
        res.status(500).json({ message: "Server error fetching failed applications" });
    }
});

module.exports = router;

