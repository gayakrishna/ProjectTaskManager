// components/TaskList.tsx
'use client';

import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, IconButton,
  Chip, Typography
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface Task {
  id: number;
  title: string;
  description?: string;
  status: string;
  priority?: string;
  dueDate?: string;
}

interface TaskListProps {
  tasks: Task[];
  onRefresh?: () => void;
}

export default function TaskList({ tasks, onRefresh }: TaskListProps) {
  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5015';
        const response = await fetch(`${API_URL}/api/Tasks/${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          alert('Task deleted successfully');
          onRefresh?.(); // Refresh the task list
        } else {
          alert('Failed to delete task');
        }
      } catch (error) {
        console.error('Delete error:', error);
        alert('Error deleting task');
      }
    }
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>ID</strong></TableCell>
            <TableCell><strong>Title</strong></TableCell>
            <TableCell><strong>Description</strong></TableCell>
            <TableCell><strong>Status</strong></TableCell>
            <TableCell><strong>Priority</strong></TableCell>
            <TableCell><strong>Due Date</strong></TableCell>
            <TableCell><strong>Actions</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.id} hover>
              <TableCell>{task.id}</TableCell>
              <TableCell>
                <Typography fontWeight="medium">{task.title}</Typography>
              </TableCell>
              <TableCell>{task.description || '-'}</TableCell>
              <TableCell>
                <Chip 
                  label={task.status}
                  color={
                    task.status === 'Completed' ? 'success' :
                    task.status === 'In Progress' ? 'primary' :
                    task.status === 'Pending' ? 'warning' : 'default'
                  }
                  size="small"
                />
              </TableCell>
              <TableCell>
                <Chip 
                  label={task.priority || 'Medium'}
                  color={
                    task.priority === 'High' ? 'error' :
                    task.priority === 'Medium' ? 'warning' : 'success'
                  }
                  size="small"
                />
              </TableCell>
              <TableCell>{task.dueDate || '-'}</TableCell>
              <TableCell>
                <IconButton size="small">
                  <EditIcon fontSize="small" />
                </IconButton>
                <IconButton 
                  size="small" 
                  color="error"
                  onClick={() => handleDelete(task.id)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}