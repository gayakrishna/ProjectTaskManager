// components/Navigation.tsx - For use INSIDE client components
"use client";

import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Link from "next/link";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

export default function Navigation() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center", mr: 4 }}>
          <TaskAltIcon sx={{ mr: 1 }} />
          <Typography variant="h6" component="div">
            <Link href="/" style={{ textDecoration: "none", color: "white" }}>
              Project Manager
            </Link>
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Button 
            color="inherit" 
            component={Link}
            href="/dashboard"
          >
            Dashboard
          </Button>
          <Button 
            color="inherit" 
            component={Link}
            href="/projects"
          >
            Projects
          </Button>
          <Button 
            color="inherit" 
            component={Link}
            href="/tasks"
          >
            Tasks
          </Button>
          <Button 
            color="inherit" 
            component={Link}
            href="/tasks/new"
            variant="outlined"
            sx={{ borderColor: "rgba(255,255,255,0.5)", color: "white" }}
          >
            New Task
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
