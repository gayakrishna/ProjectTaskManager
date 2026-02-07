import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import ProjectDetails from './components/ProjectDetails';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar navbar-dark bg-dark mb-4">
          <div className="container">
            <span className="navbar-brand mb-0 h1">Project Task Manager</span>
            <div className="navbar-nav">
              <a href="/" className="nav-link">Home</a>
            </div>
          </div>
        </nav>
        
        <main className="container">
          <Routes>
            <Route path="/" element={<ProjectList />} />
            <Route path="/create" element={<ProjectForm />} />
            <Route path="/edit/:id" element={<ProjectForm />} />
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        
        <footer className="mt-5 py-3 bg-light text-center">
          <div className="container">
            <span className="text-muted">Project Task Manager © 2024</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;