import apiClient from './apiClient';
import { Project, CreateProjectDTO } from '../types';

export const projectApi = {
  // Get all projects
  async getAllProjects(): Promise<Project[]> {
    try {
      console.log('🔄 Fetching projects from backend...');
      const response = await apiClient.get('/api/Projects');
      console.log(\✅ Got \ projects\);
      return response.data || [];
    } catch (error) {
      console.error('❌ Failed to fetch projects:', error);
      // Return empty array for now to prevent frontend crash
      return [];
    }
  },

  // Get project by ID
  async getProjectById(id: string): Promise<Project | null> {
    try {
      const response = await apiClient.get(\/api/Projects/\\);
      return response.data;
    } catch (error) {
      console.error(\❌ Failed to fetch project \:\, error);
      return null;
    }
  },

  // Create new project
  async createProject(projectData: CreateProjectDTO): Promise<Project> {
    try {
      console.log('➕ Creating project:', projectData);
      const response = await apiClient.post('/api/Projects', projectData);
      console.log('✅ Project created successfully');
      return response.data;
    } catch (error) {
      console.error('❌ Failed to create project:', error);
      throw error;
    }
  },

  // Update project
  async updateProject(id: string, projectData: Partial<CreateProjectDTO>): Promise<void> {
    try {
      await apiClient.put(\/api/Projects/\\, projectData);
      console.log(\✅ Project \ updated\);
    } catch (error) {
      console.error(\❌ Failed to update project \:\, error);
      throw error;
    }
  },

  // Delete project
  async deleteProject(id: string): Promise<void> {
    try {
      await apiClient.delete(\/api/Projects/\\);
      console.log(\✅ Project \ deleted\);
    } catch (error) {
      console.error(\❌ Failed to delete project \:\, error);
      throw error;
    }
  },
};
