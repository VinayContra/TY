const mongoose = require('mongoose');

const interviewScheduleSchema = new mongoose.Schema({
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true,
    },
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true,
    },
    applicationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    interviewType: {
        type: String,
        enum: ['Technical', 'HR', 'Managerial', 'Final', 'Other'],
        required: true,
    },
    scheduledDate: {
        type: Date,
        required: true,
    },
    scheduledTime: {
        type: String, // e.g., "10:00 AM - 11:00 AM"
        required: true,
    },
    venue: {
        type: String, // Physical address or virtual link
        required: true,
    },
    isVirtual: {
        type: Boolean,
        default: false,
    },
    meetingLink: {
        type: String, // For virtual interviews
    },
    instructions: {
        type: String, // Additional instructions for the candidate
    },
    status: {
        type: String,
        enum: ['scheduled', 'completed', 'cancelled', 'rescheduled'],
        default: 'scheduled',
    },
    reminderSent: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

module.exports = mongoose.model('InterviewSchedule', interviewScheduleSchema);

