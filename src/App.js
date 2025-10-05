import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Home from './components/Home';
import Login from './components/Login';
import EmployerDashboard from './components/EmployerDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import JobPosting from './components/JobPosting';
import SkillProfile from './components/SkillProfile';
import JobListings from './components/JobListings';
import EmployeeSkills from './components/EmployeeSkills';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/employer/dashboard" element={<EmployerDashboard />} />
              <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
              <Route path="/employer/post-job" element={<JobPosting />} />
              <Route path="/employee/skills" element={<SkillProfile />} />
              <Route path="/jobs" element={<JobListings />} />
              <Route path="/employer/employees" element={<EmployeeSkills />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
