const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    manualLogin: {
        name: { type: String, required: false },
        email: { type: String, required: false },
        password: { type: String, required: false },
    },
    googleInfo: {
        googleId: { type: String, required: true },
        email: { type: String, required: true },
    },
    usernameInfo: {
        username: { type: String, required: false },
    },
    studentInfo: {
        contactedEmail: { type: String, required: false },
        name: { type: String, required: false },
        mobile: { type: String, required: false },
        address: { type: String, required: false },
        collegeName: { type: String, required: false },
        grNumber: { type: String, required: false },
        collegeAddress: { type: String, required: false },
        city: { type: String, required: false },
        semester: { type: String, required: false },
        branch: { type: String, required: false },
    },
    emailVerification: {
        isVerified: { type: Boolean, default: false },
        verificationToken: { type: String, required: false },
        verificationTokenExpires: { type: Date, required: false },
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student',
    },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
