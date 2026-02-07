'use client';
import { Grid, Paper, Typography, Box } from '@mui/material';

const stats = [
  { title: 'Total Tasks', value: '24', color: 'primary.main' },
  { title: 'Completed', value: '15', color: 'success.main' },
  { title: 'In Progress', value: '6', color: 'warning.main' },
  { title: 'Pending', value: '3', color: 'info.main' },
];

export default function DashboardStats() {
  return (
    <Grid container spacing={3} sx={{ mt: 2, mb: 4 }}>
      {stats.map((stat, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transition: 'transform 0.2s',
              bgcolor: stat.color,
              color: 'white',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4,
              },
            }}
          >
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
              {stat.value}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              {stat.title}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
