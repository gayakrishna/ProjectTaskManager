import React, { useState, useEffect } from 'react';
import { projectService } from '../services/api';
import { useParams, Link } from 'react-router-dom';
import { Card, Container, Button, Badge } from 'react-bootstrap';

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      const response = await projectService.getProjectById(id);
      setProject(response.data);
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-4">Loading project details...</div>;
  if (!project) return <div className="alert alert-danger mt-4">Project not found</div>;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'InProgress': return 'warning';
      default: return 'secondary';
    }
  };

  return (
    <Container>
      <Card className="my-4">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h3>{project.name}</h3>
          <Badge bg={getStatusColor(project.status)}>{project.status}</Badge>
        </Card.Header>
        <Card.Body>
          <Card.Text>
            <strong>Description:</strong> {project.description || 'No description provided'}
          </Card.Text>
          <Card.Text>
            <strong>Created Date:</strong> {new Date(project.createdDate).toLocaleDateString()}
          </Card.Text>
          <Card.Text>
            <strong>Due Date:</strong> {project.dueDate ? new Date(project.dueDate).toLocaleDateString() : 'Not set'}
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <Link to={`/edit/${project.id}`} className="btn btn-warning me-2">
            Edit Project
          </Link>
          <Link to="/" className="btn btn-secondary">
            Back to Projects List
          </Link>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default ProjectDetails;