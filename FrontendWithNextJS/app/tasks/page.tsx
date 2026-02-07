import TaskList from '../components/TaskList';
import { Button, Container, Typography, Box } from '@mui/material';
import Link from 'next/link';
import AddIcon from '@mui/icons-material/Add';

export default function TasksPage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" component="h1">
            All Tasks
          </Typography>
          <Link href="/tasks/new" style={{ textDecoration: 'none' }}>
            <Button variant="contained" startIcon={<AddIcon />}>
              New Task
            </Button>
          </Link>
        </Box>
        <TaskList />
      </Box>
    </Container>
  );
}

