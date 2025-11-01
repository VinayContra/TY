const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // reference to User model
        required: true,
    },
    certificateName: {
        type: String,
        required: true,
    },
    filePath: {
        type: String, // store path like "/uploads/xyz.pdf"
        required: true,
    },
    uploadedAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Certificate", certificateSchema);
