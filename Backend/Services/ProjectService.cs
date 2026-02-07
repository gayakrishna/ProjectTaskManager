using Microsoft.EntityFrameworkCore;
using ProjectTaskAPI.Data;
using ProjectTaskAPI.DTOs;
using ProjectTaskAPI.Interfaces;
using ProjectTaskAPI.Models;

namespace ProjectTaskAPI.Services
{
    public class ProjectService : IProjectService
    {
        private readonly ApplicationDbContext _context;

        public ProjectService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Project>> GetAllProjectsAsync()
        {
            return await _context.Projects.ToListAsync();
        }

        public async Task<Project> GetProjectByIdAsync(int id)
        {
            return await _context.Projects.FindAsync(id);
        }

        public async Task<Project> CreateProjectAsync(CreateProjectDTO projectDto)
        {
            var project = new Project
            {
                Name = projectDto.Name,
                Description = projectDto.Description,
                DueDate = projectDto.DueDate,
                CreatedDate = DateTime.UtcNow,
                Status = "Pending"
            };

            _context.Projects.Add(project);
            await _context.SaveChangesAsync();
            return project;
        }

        public async Task<Project> UpdateProjectAsync(int id, UpdateProjectDTO projectDto)
        {
            var project = await _context.Projects.FindAsync(id);
            if (project == null) return null;

            if (!string.IsNullOrEmpty(projectDto.Name))
                project.Name = projectDto.Name;

            if (!string.IsNullOrEmpty(projectDto.Description))
                project.Description = projectDto.Description;

            if (projectDto.DueDate.HasValue)
                project.DueDate = projectDto.DueDate.Value;

            if (!string.IsNullOrEmpty(projectDto.Status))
                project.Status = projectDto.Status;

            _context.Projects.Update(project);
            await _context.SaveChangesAsync();
            return project;
        }

        public async Task<bool> DeleteProjectAsync(int id)
        {
            var project = await _context.Projects.FindAsync(id);
            if (project == null) return false;

            _context.Projects.Remove(project);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}