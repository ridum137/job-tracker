
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        company: String,
        role: String,
        status: { type: String, default: "Applied" },
        dateApplied: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
