import React, { useState, useEffect } from 'react';
import { projectService } from '../services/api';
import { Table, Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectService.getAllProjects();
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectService.deleteProject(id);
        fetchProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  if (loading) return <div className="text-center mt-4">Loading projects...</div>;

  return (
    <Container>
      <h2 className="my-4">Projects</h2>
      <Link to="/create" className="btn btn-primary mb-3">
        Create New Project
      </Link>
      
      {projects.length === 0 ? (
        <div className="alert alert-info">No projects found. Create your first project!</div>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Status</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>{project.id}</td>
                <td>{project.name}</td>
                <td>{project.description}</td>
                <td>
                  <span className={`badge bg-${project.status === 'Completed' ? 'success' : project.status === 'InProgress' ? 'warning' : 'secondary'}`}>
                    {project.status}
                  </span>
                </td>
                <td>{project.dueDate ? new Date(project.dueDate).toLocaleDateString() : 'Not set'}</td>
                <td>
                  <Link to={`/edit/${project.id}`} className="btn btn-sm btn-warning me-2">
                    Edit
                  </Link>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(project.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default ProjectList;