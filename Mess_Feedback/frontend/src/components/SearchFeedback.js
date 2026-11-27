import React, { useState } from 'react';
import axios from 'axios';

function SearchFeedback() {
  const [meal, setMeal] = useState('');
  const [data, setData] = useState([]);

  const handleSearch = async () => {
    const res = await axios.get(`http://localhost:3001/feedback?meal_type=${meal}`);
    setData(res.data);
  };

  return (
    <div>
      <select onChange={(e) => setMeal(e.target.value)} className="form-control mb-2">
        <option value="">Select Meal</option>
        <option>Breakfast</option>
        <option>Lunch</option>
        <option>Dinner</option>
      </select>

      <button onClick={handleSearch} className="btn btn-info mb-2">Search</button>

      <ul>
        {data.map(item => (
          <li key={item._id}>{item.student_id} - {item.rating}</li>
        ))}
      </ul>
    </div>
  );
}

export default SearchFeedback;