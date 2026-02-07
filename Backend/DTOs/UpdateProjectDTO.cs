using System.ComponentModel.DataAnnotations;

namespace ProjectTaskAPI.DTOs
{
    public class UpdateProjectDTO
    {
        [StringLength(100)]
        public string? Name { get; set; }

        [StringLength(500)]
        public string? Description { get; set; }

        public DateTime? DueDate { get; set; }

        public string? Status { get; set; }
    }
}