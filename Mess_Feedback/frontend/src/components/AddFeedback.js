import React, { useState } from 'react';
import axios from 'axios';

function AddFeedback() {
  const [form, setForm] = useState({
    student_id: '',
    meal_type: '',
    rating: '',
    comments: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { student_id, meal_type, rating, comments } = form;

    if (!student_id || !meal_type || !rating || !comments) {
      alert("All fields required");
      return;
    }

    if (rating < 1 || rating > 5) {
      alert("Rating must be 1-5");
      return;
    }

    await axios.post("http://localhost:3001/add", form);
    alert("Feedback Added");

    setForm({ student_id: '', meal_type: '', rating: '', comments: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="student_id" placeholder="Student ID" className="form-control mb-2" value={form.student_id} onChange={handleChange} />

      <select name="meal_type" className="form-control mb-2" value={form.meal_type} onChange={handleChange}>
        <option value="">Select Meal</option>
        <option>Breakfast</option>
        <option>Lunch</option>
        <option>Dinner</option>
      </select>

      <input type="number" name="rating" placeholder="Rating (1-5)" className="form-control mb-2" value={form.rating} onChange={handleChange} />

      <input name="comments" placeholder="Comments" className="form-control mb-2" value={form.comments} onChange={handleChange} />

      <button className="btn btn-success">Add Feedback</button>
    </form>
  );
}

export default AddFeedback;