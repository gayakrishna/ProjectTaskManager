'use client';
import { Box, Card, CardContent, Typography, Grid } from '@mui/material';
import { TrendingUp, CheckCircle, Pending, Assignment } from '@mui/icons-material';

export default function DashboardStats() {
  const stats = [
    { title: 'Total Tasks', value: 24, icon: <Assignment />, color: 'primary.main' },
    { title: 'Pending', value: 8, icon: <Pending />, color: 'warning.main' },
    { title: 'In Progress', value: 10, icon: <TrendingUp />, color: 'info.main' },
    { title: 'Completed', value: 6, icon: <CheckCircle />, color: 'success.main' },
  ];

  return (
    <Box sx={{ my: 3 }}>
      <Typography variant="h6" gutterBottom>Overview</Typography>
      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography color="textSecondary" gutterBottom variant="body2">
                      {stat.title}
                    </Typography>
                    <Typography variant="h5" component="div">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ color: stat.color }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
