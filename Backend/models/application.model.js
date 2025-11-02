const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true,
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true,
    },
    resume: {
        type: String, // Path to uploaded resume file
        required: true,
    },
    coverLetter: {
        type: String, // Optional cover letter text
    },
    status: {
        type: String,
        enum: ['pending', 'under_review', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'],
        default: 'pending',
    },
    appliedAt: {
        type: Date,
        default: Date.now,
    },
    reviewedAt: {
        type: Date,
    },
    rejectionReason: {
        type: String, // Reason if rejected
    },
    interviewFeedback: {
        type: String, // Feedback after interview
    },
    // Track if student failed/couldn't crack the interview
    isFailed: {
        type: Boolean,
        default: false,
    },
    failureReason: {
        type: String, // Reason for failure (if applicable)
    },
    matchedCriteria: {
        type: Object, // Store which criteria were matched
    },
}, { timestamps: true });

// Index for efficient queries
applicationSchema.index({ studentId: 1, jobId: 1 }, { unique: true }); // One application per student per job

module.exports = mongoose.model('Application', applicationSchema);

