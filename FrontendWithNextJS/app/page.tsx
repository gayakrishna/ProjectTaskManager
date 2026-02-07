// app/tasks/page.tsx
'use client'; // Add this line at the top

import { useState, useEffect } from 'react';
import TaskList from '../components/TaskList';
import { Button, Container, Typography, Box, CircularProgress, Alert } from '@mui/material';
import Link from 'next/link';
import AddIcon from '@mui/icons-material/Add';

// Define Task type based on your backend
interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
  priority?: string;
  dueDate?: string;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch tasks from backend on component mount
  useEffect(() => {
    async function fetchTasks() {
      try {
        setLoading(true);
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5015';
        
        console.log('Fetching from:', `${API_URL}/api/Tasks`);
        
        const response = await fetch(`${API_URL}/api/Tasks`, {
          headers: {
            'Content-Type': 'application/json',
          },
        });

        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch tasks: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Tasks data received:', data);
        setTasks(data);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching tasks:', err);
        setError(err.message || 'Failed to load tasks');
        setTasks([]);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  // Refresh tasks function
  const refreshTasks = async () => {
    try {
      setLoading(true);
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5015';
      const response = await fetch(`${API_URL}/api/Tasks`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch tasks: ${response.status}`);
      }

      const data = await response.json();
      setTasks(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        {/* Header with Refresh button */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" component="h1">
            All Tasks {tasks.length > 0 && `(${tasks.length})`}
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              variant="outlined" 
              onClick={refreshTasks}
              disabled={loading}
            >
              {loading ? <CircularProgress size={20} /> : 'Refresh'}
            </Button>
            
            <Link href="/tasks/new" style={{ textDecoration: 'none' }}>
              <Button variant="contained" startIcon={<AddIcon />}>
                New Task
              </Button>
            </Link>
          </Box>
        </Box>

        {/* Error Display */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
            <Box sx={{ mt: 1 }}>
              <Typography variant="body2">
                Check if backend is running at: <strong>http://localhost:5015</strong>
              </Typography>
              <Typography variant="body2">
                Test API directly: <a href="http://localhost:5015/api/Tasks" target="_blank">http://localhost:5015/api/Tasks</a>
              </Typography>
            </Box>
          </Alert>
        )}

        {/* Loading State */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
            <Typography sx={{ ml: 2 }}>Loading tasks...</Typography>
          </Box>
        ) : (
          /* Tasks List or Empty State */
          tasks.length > 0 ? (
            <>
              <TaskList tasks={tasks} onRefresh={refreshTasks} />
              
              {/* Debug Info */}
              <Box sx={{ mt: 4, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  ✅ Connected to backend: <strong>http://localhost:5015</strong><br />
                  📊 Loaded {tasks.length} tasks from API
                </Typography>
              </Box>
            </>
          ) : (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              {error ? (
                <Alert severity="warning">
                  Could not load tasks. Check backend connection.
                </Alert>
              ) : (
                <>
                  <Typography variant="h6" color="text.secondary">
                    No tasks found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Create your first task or check backend API
                  </Typography>
                  <Button 
                    variant="outlined" 
                    onClick={refreshTasks}
                    sx={{ mt: 2 }}
                  >
                    Try Again
                  </Button>
                </>
              )}
            </Box>
          )
        )}
      </Box>
    </Container>
  );
}