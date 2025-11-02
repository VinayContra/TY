const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    contactPerson: {
        name: { type: String, required: true },
        designation: { type: String },
        phone: { type: String },
    },
    companyDetails: {
        website: { type: String },
        industry: { type: String },
        size: { type: String }, // e.g., "1-50", "51-200", "201-500", "500+"
        location: { type: String },
        description: { type: String },
        logo: { type: String }, // URL or file path
    },
    emailVerification: {
        isVerified: { type: Boolean, default: false },
        verificationToken: { type: String },
        verificationTokenExpires: { type: Date },
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    role: {
        type: String,
        enum: ['company', 'admin'],
        default: 'company',
    },
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);

