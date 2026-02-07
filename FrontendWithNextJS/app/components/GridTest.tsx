// Grid v7 Test Component
import { Grid, Paper, Typography } from '@mui/material';

export default function GridTest() {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper sx={{ p: 2 }}>
          <Typography>Item 1 - Correct Grid v7 Syntax</Typography>
        </Paper>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper sx={{ p: 2 }}>
          <Typography>Item 2 - Correct Grid v7 Syntax</Typography>
        </Paper>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <Paper sx={{ p: 2 }}>
          <Typography>Item 3 - Correct Grid v7 Syntax</Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}
