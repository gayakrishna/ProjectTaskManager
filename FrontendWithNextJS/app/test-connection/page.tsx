'use client';

import { useEffect, useState } from 'react';

export default function TestConnectionPage() {
  const [status, setStatus] = useState('Testing connection...');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5015/api/Projects')
      .then(response => response.json())
      .then(data => {
        setStatus('✅ Connected to backend!');
        setProjects(data);
      })
      .catch(error => {
        setStatus('❌ Connection failed: ' + error.message);
      });
  }, []);

  const createProject = async () => {
    const project = {
      name: 'Test Project ' + new Date().toLocaleTimeString(),
      description: 'Created from frontend'
    };
    
    try {
      const response = await fetch('http://localhost:5015/api/Projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(project)
      });
      
      const newProject = await response.json();
      setProjects([...projects, newProject]);
      alert('Project created successfully!');
    } catch (error) {
      alert('Failed to create project: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>🔗 Frontend-Backend Connection Test</h1>
      
      <div style={{ 
        padding: '20px', 
        backgroundColor: status.includes('✅') ? '#d4edda' : '#f8d7da',
        border: '1px solid',
        borderColor: status.includes('✅') ? '#c3e6cb' : '#f5c6cb',
        borderRadius: '5px',
        marginBottom: '30px'
      }}>
        <h2 style={{ marginTop: 0 }}>Connection Status</h2>
        <p style={{ fontSize: '18px' }}>{status}</p>
        <p>Backend: <code>http://localhost:5015</code></p>
        <p>Frontend: <code>http://localhost:3000</code></p>
      </div>

      <div style={{ 
        padding: '20px', 
        backgroundColor: '#f8f9fa',
        border: '1px solid #e9ecef',
        borderRadius: '5px',
        marginBottom: '30px'
      }}>
        <h2>Create Test Project</h2>
        <button 
          onClick={createProject}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Create Test Project
        </button>
        <p style={{ marginTop: '10px', color: '#6c757d' }}>
          This will create a project with a timestamp in the backend
        </p>
      </div>

      <div style={{ 
        padding: '20px', 
        backgroundColor: '#fff',
        border: '1px solid #dee2e6',
        borderRadius: '5px'
      }}>
        <h2>Projects from Backend ({projects.length})</h2>
        
        {projects.length === 0 ? (
          <p>No projects found. Create one above!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {projects.map((project) => (
              <div 
                key={project.id} 
                style={{
                  padding: '15px',
                  border: '1px solid #dee2e6',
                  borderRadius: '5px',
                  backgroundColor: '#f8f9fa'
                }}
              >
                <h3 style={{ marginTop: 0 }}>{project.name}</h3>
                <p>{project.description}</p>
                <small>ID: {project.id}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        backgroundColor: '#d1ecf1',
        border: '1px solid #bee5eb',
        borderRadius: '5px'
      }}>
        <h2>🔧 Troubleshooting</h2>
        <p>If you see connection errors:</p>
        <ul>
          <li>Make sure your ASP.NET Core backend is running</li>
          <li>Check: <code>http://localhost:5015/api/Projects</code> in browser</li>
          <li>Backend should return JSON data</li>
        </ul>
      </div>
    </div>
  );
}
