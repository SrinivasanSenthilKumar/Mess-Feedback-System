import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function DeleteFeedback() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3001/feedback/${id}`)
      .then(res => setData(res.data))
      .catch(() => alert("Feedback not found"));
  }, [id]);

  const handleDelete = async () => {
    await axios.delete(`http://localhost:3001/delete/${id}`);
    alert("Deleted successfully");
    navigate("/");
  };

  if (!data) return <h3>Loading...</h3>;

  return (
    <div>
      <h3>Confirm Delete</h3>

      <p><b>Student:</b> {data.student_id}</p>
      <p><b>Meal:</b> {data.meal_type}</p>
      <p><b>Rating:</b> {data.rating}</p>

      <button onClick={handleDelete} className="btn btn-danger m-2">
        Confirm Delete
      </button>

      <button onClick={() => navigate("/")} className="btn btn-secondary">
        Cancel
      </button>
    </div>
  );
}

export default DeleteFeedback;