const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Import Model
const Feedback = require('./models/Feedback');

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/mess_feedback_db')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ---------------- ADD FEEDBACK ---------------- */
app.post('/add', async (req, res) => {
    try {
        const { student_id, meal_type, rating, comments } = req.body;

        if (!student_id || !meal_type || !rating || !comments) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: "Rating must be between 1 and 5" });
        }

        const newFeedback = new Feedback({
            student_id,
            meal_type,
            rating,
            comments
        });

        await newFeedback.save();

        res.json({ message: "Feedback added successfully" });

    } catch (err) {
        res.status(500).json({ message: "Error adding feedback", err });
    }
});

/* ---------------- GET ALL / SEARCH ---------------- */
app.get('/feedback', async (req, res) => {
    try {
        const { meal_type } = req.query;

        let filter = {};

        if (meal_type) {
            filter.meal_type = meal_type;
        }

        const data = await Feedback.find(filter).sort({ feedback_date: -1 });

        res.json(data);

    } catch (err) {
        res.status(500).json({ message: "Error fetching data", err });
    }
});

/* ---------------- GET SINGLE ---------------- */
app.get('/feedback/:id', async (req, res) => {
    try {
        const data = await Feedback.findById(req.params.id);

        if (!data) {
            return res.status(404).json({ message: "Feedback not found" });
        }

        res.json(data);

    } catch (err) {
        res.status(500).json({ message: "Invalid ID", err });
    }
});

/* ---------------- UPDATE ---------------- */
app.put('/update/:id', async (req, res) => {
    try {
        const { student_id, meal_type, rating, comments } = req.body;

        if (!student_id || !meal_type || !rating || !comments) {
            return res.status(400).json({ message: "Fields cannot be empty" });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: "Rating must be 1-5" });
        }

        const updated = await Feedback.findByIdAndUpdate(
            req.params.id,
            { student_id, meal_type, rating, comments },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Feedback not found" });
        }

        res.json({ message: "Feedback updated successfully", updated });

    } catch (err) {
        res.status(500).json({ message: "Update failed", err });
    }
});

/* ---------------- DELETE ---------------- */
app.delete('/delete/:id', async (req, res) => {
    try {
        const deleted = await Feedback.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Feedback not found" });
        }

        res.json({ message: "Feedback deleted successfully" });

    } catch (err) {
        res.status(500).json({ message: "Delete failed", err });
    }
});

/* ---------------- SERVER ---------------- */
app.listen(3001, () => {
    console.log("Server Started on port 3001");
});