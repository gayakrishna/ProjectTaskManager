"use client";

import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Paper,
  Grid,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton
} from '@mui/material';
import { NoSsr } from '@mui/material';
import { Refresh, Add, Edit, Delete } from '@mui/icons-material';

// Define project type based on backend response
interface Project {
  id: number;
  projectName: string;  // Backend uses projectName, not name
  description: string;
  client: string;
  startDate: string;
  dueDate: string;
  status: 'Active' | 'Inactive';
}

export default function ProjectsPage() {
  // State declarations
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState({
    projectName: '',
    description: '',
    client: '',
    startDate: '',
    dueDate: '',
    status: 'Active' as 'Active' | 'Inactive'
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info'
  });

  // Fetch projects on mount
  useEffect(() => {
    fetchProjects();
  }, []);

  // Fetch projects from backend
  const fetchProjects = async () => {
    setLoading(true);
    try {
      // Use your backend URL
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5015';
      console.log('📡 Fetching from backend:', `${API_URL}/api/Projects`);
      
      const response = await fetch(`${API_URL}/api/Projects`, {
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store' // Prevent caching for fresh data
      });
      
      console.log('📊 Response status:', response.status);
      
      if (!response.ok) {
        // Try the HTTPS endpoint if HTTP fails
        try {
          const httpsResponse = await fetch(`https://localhost:7284/api/Projects`);
          if (httpsResponse.ok) {
            const data = await httpsResponse.json();
            console.log('✅ Got data from HTTPS endpoint:', data.length, 'projects');
            setProjects(data);
            setSnackbar({
              open: true,
              message: `✅ Loaded ${data.length} projects from backend`,
              severity: 'success'
            });
            return;
          }
        } catch (httpsError) {
          console.log('HTTPS endpoint also failed');
        }
        throw new Error(`Backend error: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('✅ Got data from HTTP endpoint:', data.length, 'projects');
      setProjects(data);
      
      setSnackbar({
        open: true,
        message: `✅ Connected! Loaded ${data.length} projects from backend`,
        severity: 'success'
      });
      
    } catch (error: any) {
      console.error('❌ Error fetching from backend:', error);
      
      // Fallback to sample data if backend is not available
      const sampleProjects: Project[] = [
        {
          id: 1,
          projectName: 'Website Redesign',
          description: 'Redesign company website',
          client: 'ABC Corp',
          startDate: '2024-01-15',
          dueDate: '2024-03-30',
          status: 'Active'
        },
        {
          id: 2,
          projectName: 'Mobile App Development',
          description: 'Build iOS and Android app',
          client: 'XYZ Inc',
          startDate: '2024-02-01',
          dueDate: '2024-05-31',
          status: 'Active'
        },
        {
          id: 3,
          projectName: 'E-commerce Platform',
          description: 'Online store development',
          client: 'Retail Co',
          startDate: '2023-11-01',
          dueDate: '2024-01-31',
          status: 'Inactive'
        }
      ];
      
      setProjects(sampleProjects);
      
      setSnackbar({
        open: true,
        message: `⚠️ Using sample data (Backend: ${error.message})`,
        severity: 'warning'
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle save/update project with backend API
  const handleSaveProject = async () => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5015';
      const endpoint = editingProject 
        ? `${API_URL}/api/Projects/${editingProject.id}`
        : `${API_URL}/api/Projects`;
      
      const method = editingProject ? 'PUT' : 'POST';
      
      console.log('📤 Sending to backend:', endpoint, method, projectForm);
      
      const response = await fetch(endpoint, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(projectForm),
      });
      
      if (!response.ok) {
        throw new Error(`Backend error: ${response.status} ${response.statusText}`);
      }
      
      const action = editingProject ? 'updated' : 'created';
      setSnackbar({
        open: true,
        message: `✅ Project ${action} successfully in backend`,
        severity: 'success'
      });
      
      // Refresh the project list
      fetchProjects();
      
    } catch (error: any) {
      console.error('❌ Error saving project:', error);
      setSnackbar({
        open: true,
        message: `Failed to save project: ${error.message}`,
        severity: 'error'
      });
    } finally {
      setOpenDialog(false);
      setEditingProject(null);
      setProjectForm({
        projectName: '',
        description: '',
        client: '',
        startDate: '',
        dueDate: '',
        status: 'Active'
      });
    }
  };

  // Handle edit project
  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setProjectForm({
      projectName: project.projectName,
      description: project.description,
      client: project.client,
      startDate: project.startDate,
      dueDate: project.dueDate,
      status: project.status
    });
    setOpenDialog(true);
  };

  // Handle delete project with backend API
  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5015';
      console.log('🗑️ Deleting project:', id);
      
      const response = await fetch(`${API_URL}/api/Projects/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Delete failed: ${response.status}`);
      }
      
      // Remove from local state
      setProjects(projects.filter(p => p.id !== id));
      
      setSnackbar({
        open: true,
        message: '✅ Project deleted from backend',
        severity: 'success'
      });
      
    } catch (error: any) {
      console.error('❌ Delete error:', error);
      setSnackbar({
        open: true,
        message: `Failed to delete: ${error.message}`,
        severity: 'error'
      });
    }
  };

  // Loading state
  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', flexDirection: 'column', gap: 2 }}>
          <CircularProgress />
          <Typography variant="h6" color="textSecondary">
            Connecting to backend...
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Trying: http://localhost:5015/api/Projects
          </Typography>
        </Box>
      </Container>
    );
  }

  // Calculate stats
  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'Active').length;
  const inactiveProjects = projects.filter(p => p.status === 'Inactive').length;

  // Check if using real backend data or sample data
  const isUsingBackendData = projects.length > 0 && projects[0].projectName === 'Website Redesign' 
    ? false  // This is sample data
    : true;  // This is real backend data

  return (
    <NoSsr>
      <Container maxWidth="lg">
        <Box sx={{ my: 4 }}>
          {/* Header */}
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
            <Box>
              <Typography variant="h4" component="h1" fontWeight="bold">
                Projects
              </Typography>
              <Box display="flex" alignItems="center" gap={1} mt={0.5}>
                <Box 
                  sx={{ 
                    width: 10, 
                    height: 10, 
                    borderRadius: '50%',
                    backgroundColor: isUsingBackendData ? '#4CAF50' : '#FF9800'
                  }} 
                />
                <Typography variant="body2" color="textSecondary">
                  {isUsingBackendData 
                    ? `✅ Connected to backend (${projects.length} projects)` 
                    : '⚠️ Using sample data (Backend not connected)'}
                </Typography>
              </Box>
            </Box>
            <Box display="flex" gap={2}>
              <Button
                variant="outlined"
                startIcon={<Refresh />}
                onClick={fetchProjects}
                disabled={loading}
              >
                {loading ? <CircularProgress size={20} /> : 'Refresh'}
              </Button>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => {
                  setEditingProject(null);
                  setProjectForm({
                    projectName: '',
                    description: '',
                    client: '',
                    startDate: '',
                    dueDate: '',
                    status: 'Active'
                  });
                  setOpenDialog(true);
                }}
              >
                New Project
              </Button>
            </Box>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={3} mb={4}>
            <Grid item xs={12} sm={6} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="primary">
                  {totalProjects}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Total Projects
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="success.main">
                  {activeProjects}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Active Projects
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4" fontWeight="bold" color="warning.main">
                  {inactiveProjects}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Inactive Projects
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Connection Status Alert */}
          {!isUsingBackendData && (
            <Alert severity="warning" sx={{ mb: 3 }}>
              <Typography fontWeight="bold">Backend Connection Issue</Typography>
              <Typography variant="body2">
                Using sample data. Check if backend is running at:{' '}
                <a href="http://localhost:5015/api/Projects" target="_blank" style={{ color: 'inherit' }}>
                  http://localhost:5015/api/Projects
                </a>
              </Typography>
            </Alert>
          )}

          {/* Projects Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'grey.100' }}>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Project Name</strong></TableCell>
                  <TableCell><strong>Description</strong></TableCell>
                  <TableCell><strong>Client</strong></TableCell>
                  <TableCell><strong>Start Date</strong></TableCell>
                  <TableCell><strong>Due Date</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell align="right"><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {projects.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                      <Typography>No projects found</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  projects.map((project) => (
                    <TableRow key={project.id} hover>
                      <TableCell>{project.id}</TableCell>
                      <TableCell>
                        <Typography fontWeight="medium">{project.projectName}</Typography>
                      </TableCell>
                      <TableCell>{project.description}</TableCell>
                      <TableCell>{project.client}</TableCell>
                      <TableCell>{project.startDate}</TableCell>
                      <TableCell>{project.dueDate}</TableCell>
                      <TableCell>
                        <Chip 
                          label={project.status} 
                          color={project.status === 'Active' ? 'success' : 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="right">
                        <IconButton 
                          size="small" 
                          onClick={() => handleEdit(project)}
                          color="primary"
                          title="Edit"
                        >
                          <Edit />
                        </IconButton>
                        <IconButton 
                          size="small" 
                          onClick={() => handleDelete(project.id)}
                          color="error"
                          title="Delete"
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Footer Info */}
          <Box sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}>
            <Typography variant="body2" color="textSecondary" align="center">
              Project Manager © 2024 - Full-stack CRUD Application<br />
              Backend: <a href="http://localhost:5015" target="_blank">http://localhost:5015</a> | 
              Frontend: <a href="http://localhost:3000" target="_blank">http://localhost:3000</a>
            </Typography>
          </Box>

          {/* Add/Edit Dialog */}
          <Dialog 
            open={openDialog} 
            onClose={() => setOpenDialog(false)}
            maxWidth="sm" 
            fullWidth
          >
            <DialogTitle>
              {editingProject ? 'Edit Project' : 'New Project'}
            </DialogTitle>
            <DialogContent>
              <Box sx={{ pt: 2 }}>
                <TextField
                  fullWidth
                  label="Project Name"
                  value={projectForm.projectName}
                  onChange={(e) => setProjectForm({ ...projectForm, projectName: e.target.value })}
                  sx={{ mb: 2 }}
                  required
                />
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Client"
                  value={projectForm.client}
                  onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Start Date"
                  type="date"
                  value={projectForm.startDate}
                  onChange={(e) => setProjectForm({ ...projectForm, startDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Due Date"
                  type="date"
                  value={projectForm.dueDate}
                  onChange={(e) => setProjectForm({ ...projectForm, dueDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  select
                  label="Status"
                  value={projectForm.status}
                  onChange={(e) => setProjectForm({ 
                    ...projectForm, 
                    status: e.target.value as 'Active' | 'Inactive' 
                  })}
                  SelectProps={{ native: true }}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </TextField>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button 
                onClick={handleSaveProject} 
                variant="contained"
                disabled={!projectForm.projectName.trim()}
              >
                {editingProject ? 'Update' : 'Create'}
              </Button>
            </DialogActions>
          </Dialog>

          {/* Snackbar for notifications */}
          <Snackbar
            open={snackbar.open}
            autoHideDuration={6000}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          >
            <Alert 
              severity={snackbar.severity} 
              onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Box>
      </Container>
    </NoSsr>
  );
}