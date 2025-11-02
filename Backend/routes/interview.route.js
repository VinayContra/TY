const express = require("express");
const verifyCompany = require("../middleware/companyMiddleware");
const verifyUser = require("../middleware/authMiddleware");
const InterviewSchedule = require("../models/interviewSchedule.model");
const Application = require("../models/application.model");
const Job = require("../models/job.model");
const router = express.Router();

// Company: Schedule an interview
router.post("/schedule", verifyCompany, async (req, res) => {
    try {
        const companyId = req.company._id;
        const {
            applicationId,
            studentId,
            jobId,
            interviewType,
            scheduledDate,
            scheduledTime,
            venue,
            isVirtual,
            meetingLink,
            instructions,
        } = req.body;

        if (!studentId || !jobId || !interviewType || !scheduledDate || !scheduledTime || !venue) {
            return res.status(400).json({ message: "Required fields missing" });
        }

        // Verify application exists and belongs to company
        if (applicationId) {
            const application = await Application.findOne({
                _id: applicationId,
                companyId,
                studentId,
            });

            if (!application) {
                return res.status(404).json({ message: "Application not found" });
            }

            // Update application status
            application.status = 'interview_scheduled';
            await application.save();
        }

        // Create interview schedule
        const schedule = await InterviewSchedule.create({
            companyId,
            jobId,
            applicationId: applicationId || null,
            studentId,
            interviewType,
            scheduledDate: new Date(scheduledDate),
            scheduledTime,
            venue,
            isVirtual: isVirtual || false,
            meetingLink: meetingLink || null,
            instructions: instructions || null,
        });

        res.status(201).json({
            message: "Interview scheduled successfully",
            schedule,
        });
    } catch (error) {
        console.error("Schedule interview error:", error);
        res.status(500).json({ message: "Server error scheduling interview" });
    }
});

// Company: Get all interview schedules
router.get("/company/schedules", verifyCompany, async (req, res) => {
    try {
        const companyId = req.company._id;
        const { status, jobId, page = 1, limit = 10 } = req.query;

        const query = { companyId };
        if (status) query.status = status;
        if (jobId) query.jobId = jobId;

        const schedules = await InterviewSchedule.find(query)
            .populate('studentId', 'studentInfo googleInfo')
            .populate('jobId', 'title location')
            .sort({ scheduledDate: 1 })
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

// Company: Update interview schedule
router.put("/schedule/:scheduleId", verifyCompany, async (req, res) => {
    try {
        const { scheduleId } = req.params;
        const companyId = req.company._id;

        const schedule = await InterviewSchedule.findOne({ _id: scheduleId, companyId });
        if (!schedule) {
            return res.status(404).json({ message: "Schedule not found" });
        }

        // Update fields
        Object.keys(req.body).forEach(key => {
            if (req.body[key] !== undefined) {
                if (key === 'scheduledDate') {
                    schedule[key] = new Date(req.body[key]);
                } else {
                    schedule[key] = req.body[key];
                }
            }
        });

        await schedule.save();

        res.status(200).json({
            message: "Schedule updated successfully",
            schedule,
        });
    } catch (error) {
        console.error("Update schedule error:", error);
        res.status(500).json({ message: "Server error updating schedule" });
    }
});

// Company: Cancel interview
router.put("/schedule/:scheduleId/cancel", verifyCompany, async (req, res) => {
    try {
        const { scheduleId } = req.params;
        const companyId = req.company._id;
        const { reason } = req.body;

        const schedule = await InterviewSchedule.findOne({ _id: scheduleId, companyId });
        if (!schedule) {
            return res.status(404).json({ message: "Schedule not found" });
        }

        schedule.status = 'cancelled';
        if (reason) {
            schedule.instructions = (schedule.instructions || '') + `\nCancellation reason: ${reason}`;
        }
        await schedule.save();

        res.status(200).json({
            message: "Interview cancelled successfully",
            schedule,
        });
    } catch (error) {
        console.error("Cancel schedule error:", error);
        res.status(500).json({ message: "Server error cancelling interview" });
    }
});

// Company: Mark interview as completed and update student status
router.put("/schedule/:scheduleId/complete", verifyCompany, async (req, res) => {
    try {
        const { scheduleId } = req.params;
        const { passed, feedback } = req.body;
        const companyId = req.company._id;

        const schedule = await InterviewSchedule.findOne({ _id: scheduleId, companyId });
        if (!schedule) {
            return res.status(404).json({ message: "Schedule not found" });
        }

        schedule.status = 'completed';
        await schedule.save();

        // Update application status
        if (schedule.applicationId) {
            const application = await Application.findById(schedule.applicationId);
            if (application) {
                application.interviewFeedback = feedback || '';
                
                if (passed) {
                    // Student passed - can proceed to next round or final selection
                    // You might want to keep status as 'interview_scheduled' for next round
                    // or change to 'selected' if this was final round
                } else {
                    // Student failed
                    application.isFailed = true;
                    application.failureReason = feedback || 'Did not clear the interview';
                    application.status = 'rejected';
                }
                
                await application.save();
            }
        }

        res.status(200).json({
            message: "Interview marked as completed",
            schedule,
        });
    } catch (error) {
        console.error("Complete interview error:", error);
        res.status(500).json({ message: "Server error completing interview" });
    }
});

// Student: Get interview details
router.get("/schedule/:scheduleId", verifyUser, async (req, res) => {
    try {
        const { scheduleId } = req.params;
        const studentId = req.user._id;

        const schedule = await InterviewSchedule.findOne({ _id: scheduleId, studentId })
            .populate('companyId', 'companyName contactPerson companyDetails')
            .populate('jobId', 'title location jobType');

        if (!schedule) {
            return res.status(404).json({ message: "Schedule not found" });
        }

        res.status(200).json({ schedule });
    } catch (error) {
        console.error("Get schedule error:", error);
        res.status(500).json({ message: "Server error fetching schedule" });
    }
});

module.exports = router;

