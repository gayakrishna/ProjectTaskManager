// Server Component version (if you want to use async/await)
import { Container, Typography, Box, Button, Paper } from '@mui/material';
import Link from 'next/link';

export default async function TaskDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  // Await the params promise for server components
  const { id } = await params;
  const taskId = id || '1';
  
  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Task Details
        </Typography>
        
        <Paper sx={{ p: 3, mt: 2 }}>
          <Typography variant="h5" gutterBottom>
            Task #{taskId}: Design Homepage
          </Typography>
          
          <Typography variant="body1" paragraph>
            This is a detailed description of the task. It includes all requirements and specifications.
          </Typography>
          
          <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <Typography variant="body2">
              <strong>Status:</strong> In Progress
            </Typography>
            <Typography variant="body2">
              <strong>Priority:</strong> High
            </Typography>
            <Typography variant="body2">
              <strong>Created:</strong> 2024-01-15
            </Typography>
            <Typography variant="body2">
              <strong>Due Date:</strong> 2024-01-30
            </Typography>
          </Box>
          
          <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
            <Link href="/tasks" passHref>
              <Button variant="outlined">
                Back to Tasks
              </Button>
            </Link>
            <Link href="/dashboard" passHref>
              <Button variant="contained" color="primary">
                Go to Dashboard
              </Button>
            </Link>
          </Box>
        </Paper>
        
        <Paper sx={{ mt: 3, p: 2, bgcolor: 'success.light', borderRadius: 1 }}>
          <Typography variant="body2">
            ? Task details page (Server Component) ID: {taskId}
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}
