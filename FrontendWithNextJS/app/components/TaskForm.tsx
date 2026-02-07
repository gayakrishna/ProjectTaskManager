'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema, TaskFormData } from '../lib/types';
import { TextField, Button, Select, MenuItem, FormControl, InputLabel, Box, Stack } from '@mui/material';
import Link from 'next/link';

interface TaskFormProps {
  initialData?: TaskFormData;
  onSubmit: (data: TaskFormData) => void;
  isSubmitting?: boolean;
}

export default function TaskForm({ initialData, onSubmit, isSubmitting }: TaskFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        <TextField
          label="Title"
          {...register('title')}
          error={!!errors.title}
          helperText={errors.title?.message}
          fullWidth
          required
        />
        
        <TextField
          label="Description"
          {...register('description')}
          error={!!errors.description}
          helperText={errors.description?.message}
          multiline
          rows={4}
          fullWidth
        />
        
        <FormControl fullWidth error={!!errors.status}>
          <InputLabel>Status</InputLabel>
          <Select
            {...register('status')}
            label="Status"
            defaultValue="pending"
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="in-progress">In Progress</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
          </Select>
        </FormControl>
        
        <FormControl fullWidth error={!!errors.priority}>
          <InputLabel>Priority</InputLabel>
          <Select
            {...register('priority')}
            label="Priority"
            defaultValue="medium"
          >
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </Select>
        </FormControl>
        
        <TextField
          label="Due Date"
          type="date"
          {...register('dueDate')}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />
        
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button
            type="button"
            variant="outlined"
            component={Link}
            href="/tasks"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save Task'}
          </Button>
        </Box>
      </Stack>
    </form>
  );
}

