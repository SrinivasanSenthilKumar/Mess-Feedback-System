const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema({
    student_id: {
        type: String,
        required: true,
        trim: true
    },
    meal_type: {
        type: String,
        enum: ['Breakfast', 'Lunch', 'Dinner'],
        required: true
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    },
    comments: {
        type: String,
        required: true,
        trim: true
    },
    feedback_date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Feedback', FeedbackSchema);