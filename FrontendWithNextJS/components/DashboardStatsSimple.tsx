// components/DashboardStatsSimple.tsx
"use client";

import { Grid, Paper, Typography } from "@mui/material";

export default function DashboardStatsSimple() {
  const stats = [
    { label: "Total Tasks", value: "24", color: "#1976d2" },
    { label: "Completed", value: "15", color: "#2e7d32" },
    { label: "In Progress", value: "6", color: "#ed6c02" },
    { label: "Pending", value: "3", color: "#0288d1" },
  ];

  return (
    <Grid container spacing={3} mb={4}>
      {stats.map((stat) => (
        <Grid item xs={12} sm={6} md={3} key={stat.label}>
          <Paper
            sx={{
              p: 3,
              textAlign: "center",
              backgroundColor: `${stat.color}15`,
              borderLeft: `4px solid ${stat.color}`,
            }}
          >
            <Typography variant="h4" fontWeight="bold" style={{ color: stat.color }}>
              {stat.value}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {stat.label}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
