import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Templates from './pages/Templates';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import ResumeBuilder from './pages/ResumeBuilder';
import MyResumes from './pages/MyResumes';

function App() {
  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/builder" element={<ResumeBuilder />} />
          <Route path="/builder/:id" element={<ResumeBuilder />} />
          <Route path="/my-resumes" element={<MyResumes />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;