// App.js - Root component with React Router setup
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import CreateForm from './pages/CreateForm';
import FillForm from './pages/FillForm';
import Responses from './pages/Responses';

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Dashboard - view all forms */}
        <Route path="/" element={<AdminDashboard />} />

        {/* Create a new form */}
        <Route path="/create" element={<CreateForm />} />

        {/* Edit existing form */}
        <Route path="/edit/:id" element={<CreateForm />} />

        {/* Public form fill page - shared via URL */}
        <Route path="/form/:id" element={<FillForm />} />

        {/* View responses for a form */}
        <Route path="/responses/:id" element={<Responses />} />
      </Routes>
    </Router>
  );
}

export default App;
