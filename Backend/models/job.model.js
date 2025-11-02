const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    jobDescriptionFile: {
        type: String, // Path to uploaded JD file (PDF/DOC)
    },
    requirements: {
        minSemester: { type: Number }, // Minimum semester requirement
        requiredBranch: [{ type: String }], // e.g., ["CSE", "IT", "ECE"]
        requiredSkills: [{ type: String }], // e.g., ["JavaScript", "React", "Node.js"]
        minCGPA: { type: Number }, // Minimum CGPA requirement
        requiredPhases: [{ type: String }], // Required completed phases, e.g., ["Phase 1", "Phase 2"]
        experience: { type: String }, // e.g., "0-2 years", "Fresher"
    },
    jobType: {
        type: String,
        enum: ['Full Time', 'Part Time', 'Internship', 'Contract'],
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    salaryRange: {
        min: { type: Number },
        max: { type: Number },
        currency: { type: String, default: 'INR' },
    },
    applicationDeadline: {
        type: Date,
        required: true,
    },
    interviewDate: {
        type: Date,
    },
    status: {
        type: String,
        enum: ['active', 'closed', 'draft'],
        default: 'active',
    },
    totalApplications: {
        type: Number,
        default: 0,
    },
    selectedCount: {
        type: Number,
        default: 0,
    },
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);

