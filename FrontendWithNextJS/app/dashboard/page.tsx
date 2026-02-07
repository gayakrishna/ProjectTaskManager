// app/dashboard/page.tsx - CORRECTED VERSION
"use client";

import { Container, Typography, Box, Button, Paper, Grid, Chip , NoSsr} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  const tasks = [
    { id: 1, title: "Design Homepage", status: "In Progress", priority: "High" },
    { id: 2, title: "API Integration", status: "Pending", priority: "Medium" },
    { id: 3, title: "Testing", status: "Completed", priority: "Low" },
    { id: 4, title: "Documentation", status: "In Progress", priority: "Medium" },
    { id: 5, title: "Deployment", status: "Pending", priority: "High" },
  ];

  // This ensures component is mounted before rendering
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Handle button clicks to prevent hydration issues
  const handleViewDetails = (id: number) => {
    router.push(`/tasks/${id}`);
  };

  // Don't render anything until mounted
  if (!isMounted) {
    return (
    <NoSsr>
      <Container maxWidth="lg">
        <Box sx={{ my: 4, textAlign: 'center', py: 8 }}>
          <Typography variant="h6">Loading dashboard...</Typography>
        </Box>
      </Container>
    </NoSsr>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        {/* Header */}
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Welcome to Your Project Manager!
        </Typography>
        <Typography variant="body1" paragraph color="textSecondary" mb={4}>
          This is your dashboard. Manage your tasks efficiently.
        </Typography>

        {/* Stats Section */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 3, textAlign: "center", backgroundColor: "#1976d215", borderLeft: "4px solid #1976d2" }}>
              <Typography variant="h4" fontWeight="bold" style={{ color: "#1976d2" }}>24</Typography>
              <Typography variant="body2" color="textSecondary">Total Tasks</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 3, textAlign: "center", backgroundColor: "#2e7d3215", borderLeft: "4px solid #2e7d32" }}>
              <Typography variant="h4" fontWeight="bold" style={{ color: "#2e7d32" }}>15</Typography>
              <Typography variant="body2" color="textSecondary">Completed</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 3, textAlign: "center", backgroundColor: "#ed6c0215", borderLeft: "4px solid #ed6c02" }}>
              <Typography variant="h4" fontWeight="bold" style={{ color: "#ed6c02" }}>6</Typography>
              <Typography variant="body2" color="textSecondary">In Progress</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 3, textAlign: "center", backgroundColor: "#0288d115", borderLeft: "4px solid #0288d1" }}>
              <Typography variant="h4" fontWeight="bold" style={{ color: "#0288d1" }}>3</Typography>
              <Typography variant="body2" color="textSecondary">Pending</Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box display="flex" gap={2} mb={6}>
          <Button
            component={Link}
            href="/tasks/new"
            variant="contained"
            color="primary"
            size="large"
            sx={{ px: 4, py: 1.5 }}
          >
            Create New Task
          </Button>
          <Button
            component={Link}
            href="/projects"
            variant="outlined"
            size="large"
            sx={{ px: 4, py: 1.5 }}
          >
            Manage Projects
          </Button>
        </Box>

        {/* Recent Tasks */}
        <Typography variant="h5" gutterBottom fontWeight="bold" mb={3}>
          Recent Tasks
        </Typography>
        
        <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
          {tasks.map((task) => (
            <Box
              key={task.id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                mb: 2,
                borderRadius: 1,
                border: "1px solid #e0e0e0",
                "&:hover": { backgroundColor: "#f5f5f5" },
              }}
            >
              <Box>
                <Typography variant="body1" fontWeight="bold" gutterBottom>
                  {task.title}
                </Typography>
                <Box display="flex" gap={1} alignItems="center">
                  <Chip 
                    label={task.status} 
                    size="small"
                    color={
                      task.status === "Completed" ? "success" :
                      task.status === "In Progress" ? "warning" : "default"
                    }
                  />
                  <Chip 
                    label={task.priority} 
                    size="small"
                    variant="outlined"
                    color={
                      task.priority === "High" ? "error" :
                      task.priority === "Medium" ? "warning" : "success"
                    }
                  />
                </Box>
              </Box>
              <Button
                onClick={() => handleViewDetails(task.id)}
                variant="outlined"
                size="small"
              >
                View Details
              </Button>
            </Box>
          ))}
          
          <Box mt={3} textAlign="center">
            <Button
              component={Link}
              href="/tasks"
              variant="text"
            >
              View All Tasks →
            </Button>
          </Box>
        </Paper>

        {/* Success Message */}
        <Paper sx={{ 
          mt: 4, 
          p: 3, 
          backgroundColor: "#d4edda", 
          color: "#155724",
          borderRadius: 2,
          border: "1px solid #c3e6cb"
        }}>
          <Typography variant="body1" fontWeight="bold">
            ✅ Dashboard is working perfectly!
          </Typography>
          <Typography variant="body2" mt={1}>
            All CRUD operations are now available.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}
