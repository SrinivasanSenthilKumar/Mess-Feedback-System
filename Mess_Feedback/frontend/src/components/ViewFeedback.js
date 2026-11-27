import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ViewFeedback() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3001/feedback");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`http://localhost:3001/delete/${id}`);
      alert("Deleted successfully");
      fetchData();
    }
  };

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Student</th>
          <th>Meal</th>
          <th>Rating</th>
          <th>Comments</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {data.map(item => (
          <tr key={item._id}>
            <td>{item.student_id}</td>
            <td>{item.meal_type}</td>
            <td>{item.rating}</td>
            <td>{item.comments}</td>
            <td>
              <Link to={`/update/${item._id}`} className="btn btn-warning btn-sm m-1">Edit</Link>
              <Link to={`/delete/${item._id}`} className="btn btn-danger btn-sm m-1">Delete</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ViewFeedback;