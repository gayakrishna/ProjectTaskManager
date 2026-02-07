using ProjectTaskAPI.DTOs;
using ProjectTaskAPI.Models;

namespace ProjectTaskAPI.Interfaces
{
    public interface IProjectService
    {
        Task<IEnumerable<Project>> GetAllProjectsAsync();
        Task<Project> GetProjectByIdAsync(int id);
        Task<Project> CreateProjectAsync(CreateProjectDTO projectDto);
        Task<Project> UpdateProjectAsync(int id, UpdateProjectDTO projectDto);
        Task<bool> DeleteProjectAsync(int id);
    }
}