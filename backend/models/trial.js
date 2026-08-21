const mongoose = require("mongoose");

const trialSchema = new mongoose.Schema(
    {
        trialName: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            required: true,
            enum: ["Planned", "Active", "Completed"]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Trial", trialSchema);