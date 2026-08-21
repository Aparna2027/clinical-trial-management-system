const express = require("express");
const bcrypt = require("bcryptjs");
const passport = require("../config/passport");

const User = require("../models/users");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User registered successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// LOGIN
router.post("/login", passport.authenticate("local"), (req, res) => {
    res.json({
        message: "Login successful",
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
});

// LOGOUT
router.post("/logout", (req, res) => {
    req.logout((error) => {
        if (error) {
            return res.status(500).json({
                message: error.message
            });
        }

        res.json({
            message: "Logout successful"
        });
    });
});

module.exports = router;