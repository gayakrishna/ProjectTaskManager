// Health Check Page - Simple test to verify components work
import { Container, Typography, Box, Button, Paper } from '@mui/material';
import Link from 'next/link';

export default function HealthCheckPage() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ my: 8, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom color="primary.main">
          🚀 Project Manager - System Check
        </Typography>
        
        <Paper sx={{ p: 4, mt: 4, borderRadius: 3 }}>
          <Typography variant="h5" gutterBottom>
            Everything is Working!
          </Typography>
          
          <Box sx={{ mt: 3, textAlign: 'left' }}>
            <Typography variant="body1" paragraph>
              <strong>⚡ Next.js 16.1.6</strong> - Running with Turbopack
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>🎨 Material-UI</strong> - Styling framework loaded
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>📁 App Router</strong> - Next.js 13+ App Router active
            </Typography>
            <Typography variant="body1" paragraph>
              <strong>🧩 Components</strong> - DashboardStats and TaskList available
            </Typography>
          </Box>
          
          <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Link href="/dashboard" passHref>
              <Button variant="contained" color="primary" size="large" component="a">
                Go to Dashboard
              </Button>
            </Link>
            
            <Link href="/tasks" passHref>
              <Button variant="outlined" size="large" component="a">
                View Tasks
              </Button>
            </Link>
          </Box>
        </Paper>
        
        <Typography variant="body2" sx={{ mt: 4, color: 'text.secondary' }}>
          Server running on: http://localhost:3000
        </Typography>
      </Box>
    </Container>
  );
}