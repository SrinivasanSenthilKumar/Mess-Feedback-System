import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import AddFeedback from './components/AddFeedback';
import ViewFeedback from './components/ViewFeedback';
import SearchFeedback from './components/SearchFeedback';
import UpdateFeedback from './components/UpdateFeedback';
import DeleteFeedback from './components/DeleteFeedback';

function App() {
  return (
    <BrowserRouter>
      <div className="container mt-3">
        <h2 className="text-center">Mess Feedback System</h2>

        <div className="text-center mb-3">
          <Link to="/" className="btn btn-primary m-1">View</Link>
          <Link to="/add" className="btn btn-success m-1">Add</Link>
          <Link to="/search" className="btn btn-warning m-1">Search</Link>
        </div>

        <Routes>
          <Route path="/" element={<ViewFeedback />} />
          <Route path="/add" element={<AddFeedback />} />
          <Route path="/search" element={<SearchFeedback />} />
          <Route path="/update/:id" element={<UpdateFeedback />} />
          <Route path="/delete/:id" element={<DeleteFeedback />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;