import { z } from 'zod';

// ======================
// TASK TYPES (Zod-based)
// ======================
export const taskSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['pending', 'in-progress', 'completed']),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type TaskFormData = z.infer<typeof taskSchema>;

export interface Task extends TaskFormData {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFilters {
  status?: Task['status'];
  priority?: Task['priority'];
  search?: string;
}

export interface DashboardStats {
  total: number;
  pending: number;
  completed: number;
  overdue: number;
}

// ======================
// PROJECT TYPES (For Backend API)
// ======================
export interface Project {
  id?: string;
  name: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProjectDTO {
  name: string;
  description: string;
}

export interface UpdateProjectDTO {
  name?: string;
  description?: string;
}

// ======================
// API RESPONSE TYPES
// ======================
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ======================
// BACKEND-SPECIFIC TASK TYPES
// ======================
// These match your ASP.NET Core backend models
export interface BackendTask {
  id?: string;
  title: string;
  description: string;
  status: 'Pending' | 'InProgress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  projectId?: string;
  dueDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateBackendTaskDTO {
  title: string;
  description: string;
  status: 'Pending' | 'InProgress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  projectId?: string;
  dueDate?: string;
}

// ======================
// TYPE CONVERSION UTILITIES
// ======================
export const taskConverters = {
  // Convert frontend task to backend format
  toBackend(task: TaskFormData): CreateBackendTaskDTO {
    // Map status from lowercase to capitalized enum
    const statusMap = {
      'pending': 'Pending',
      'in-progress': 'InProgress',
      'completed': 'Completed'
    } as const;

    // Map priority from lowercase to capitalized
    const priorityMap = {
      'low': 'Low',
      'medium': 'Medium',
      'high': 'High'
    } as const;

    return {
      title: task.title,
      description: task.description || '',
      status: statusMap[task.status],
      priority: priorityMap[task.priority],
      dueDate: task.dueDate,
    };
  },

  // Convert backend task to frontend format
  fromBackend(backendTask: BackendTask): Task {
    // Map status from backend to frontend
    const statusMap = {
      'Pending': 'pending',
      'InProgress': 'in-progress',
      'Completed': 'completed'
    } as const;

    // Map priority from backend to frontend
    const priorityMap = {
      'Low': 'low',
      'Medium': 'medium',
      'High': 'high'
    } as const;

    return {
      id: backendTask.id || '',
      title: backendTask.title,
      description: backendTask.description,
      status: statusMap[backendTask.status],
      priority: priorityMap[backendTask.priority],
      dueDate: backendTask.dueDate,
      createdAt: backendTask.createdAt || '',
      updatedAt: backendTask.updatedAt || '',
    };
  },
};