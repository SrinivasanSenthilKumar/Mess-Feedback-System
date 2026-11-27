import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function UpdateFeedback() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    student_id: '',
    meal_type: '',
    rating: '',
    comments: ''
  });

  useEffect(() => {
    axios.get(`http://localhost:3001/feedback/${id}`)
      .then(res => setForm(res.data));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    const handleUpdate = async (e) => {
  e.preventDefault();

  const { student_id, meal_type, rating, comments } = form;

  if (!student_id || !meal_type || !rating || !comments) {
    alert("All fields required");
    return;
  }

  if (rating < 1 || rating > 5) {
    alert("Rating must be between 1 and 5");
    return;
  }

  try {
    await axios.put(`http://localhost:3001/update/${id}`, form);
    alert("Updated successfully");
    navigate("/");
  } catch (err) {
    if (err.response) {
      alert(err.response.data.message);
    } else {
      alert("Server not reachable");
    }
  }
};
  };

  return (
    <form onSubmit={handleUpdate}>
      <input name="student_id" className="form-control mb-2" value={form.student_id} onChange={handleChange} />

      <select name="meal_type" className="form-control mb-2" value={form.meal_type} onChange={handleChange}>
        <option>Breakfast</option>
        <option>Lunch</option>
        <option>Dinner</option>
      </select>

      <input type="number" name="rating" className="form-control mb-2" value={form.rating} onChange={handleChange} />

      <input name="comments" className="form-control mb-2" value={form.comments} onChange={handleChange} />

      <button className="btn btn-primary">Update</button>
    </form>
  );
}

export default UpdateFeedback;