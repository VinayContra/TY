const mongoose = require("mongoose");

const moduleSchema = new mongoose.Schema({
    name: String,
    markAsDone: { type: Boolean, default: false },
});

const phaseSchema = new mongoose.Schema({
    id: Number,
    title: String,
    duration: String,
    description: String,
    topics: [String],
    objective: String,
    charges: String,
    locked: { type: Boolean, default: false },
    module: { type: Map, of: moduleSchema }, // 👈 allows object-like key-value storage
});

const userPhaseSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    phases: [phaseSchema],
});

module.exports = mongoose.model("UserPhase", userPhaseSchema);
