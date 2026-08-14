const express = require("express");

const app = express();
const PORT = 3000;

// Allows the server to receive JSON data
app.use(express.json());

// Temporary storage for feedback
const feedback = [];

// POST - Submit feedback
app.post("/api/feedback", (req, res) => {
    const { name, email, message } = req.body;

    // Check that all required fields are provided
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            error: "Name, email, and message are required."
        });
    }

    const newFeedback = {
        name,
        email,
        message
    };

    feedback.push(newFeedback);

    res.status(201).json({
        message: "Feedback submitted successfully.",
        feedback: newFeedback
    });
});

// GET - View all feedback
app.get("/api/feedback", (req, res) => {
    res.status(200).json(feedback);
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found."
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});