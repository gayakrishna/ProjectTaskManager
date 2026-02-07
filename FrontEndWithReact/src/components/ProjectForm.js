import React, { useState, useEffect } from 'react';
import { projectService } from '../services/api';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';

const ProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [project, setProject] = useState({
    name: '',
    description: '',
    dueDate: '',
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchProject();
    }
  }, [id]);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const response = await projectService.getProjectById(id);
      const projectData = response.data;
      setProject({
        name: projectData.name,
        description: projectData.description || '',
        dueDate: projectData.dueDate ? projectData.dueDate.split('T')[0] : '',
      });
    } catch (error) {
      console.error('Error fetching project:', error);
      setError('Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProject({ ...project, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEditMode) {
        await projectService.updateProject(id, project);
      } else {
        await projectService.createProject(project);
      }
      navigate('/');
    } catch (error) {
      console.error('Error saving project:', error);
      setError('Error saving project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) return <div className="text-center mt-4">Loading project...</div>;

  return (
    <Container>
      <h2 className="my-4">{isEditMode ? 'Edit Project' : 'Create New Project'}</h2>
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Project Name *</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={project.name}
            onChange={handleChange}
            required
            placeholder="Enter project name"
            disabled={loading}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="description"
            value={project.description}
            onChange={handleChange}
            placeholder="Enter project description"
            disabled={loading}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Due Date</Form.Label>
          <Form.Control
            type="date"
            name="dueDate"
            value={project.dueDate}
            onChange={handleChange}
            disabled={loading}
          />
        </Form.Group>

        <Button variant="primary" type="submit" disabled={loading} className="me-2">
          {loading ? 'Saving...' : (isEditMode ? 'Update' : 'Create')} Project
        </Button>
        <Button variant="secondary" onClick={() => navigate('/')} disabled={loading}>
          Cancel
        </Button>
      </Form>
    </Container>
  );
};

export default ProjectForm;