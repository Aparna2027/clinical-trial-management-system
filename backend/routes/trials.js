const express = require("express");
const Trial = require("../models/trial");

const router = express.Router();

// GET all trials
router.get("/", async (req, res) => {
    try {
        const trials = await Trial.find();
        res.status(200).json(trials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE a new trial
router.post("/", async (req, res) => {
    try {
        const trial = new Trial(req.body);
        const savedTrial = await trial.save();

        res.status(201).json(savedTrial);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE a trial
router.put("/:id", async (req, res) => {
    try {
        const updatedTrial = await Trial.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedTrial) {
            return res.status(404).json({ message: "Trial not found" });
        }

        res.status(200).json(updatedTrial);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE a trial
router.delete("/:id", async (req, res) => {
    try {
        const deletedTrial = await Trial.findByIdAndDelete(req.params.id);

        if (!deletedTrial) {
            return res.status(404).json({ message: "Trial not found" });
        }

        res.status(200).json({ message: "Trial deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;