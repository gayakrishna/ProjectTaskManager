using System.ComponentModel.DataAnnotations;

namespace ProjectTaskAPI.DTOs
{
    public class CreateProjectDTO
    {
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [StringLength(500)]
        public string Description { get; set; } = string.Empty;

        public DateTime? DueDate { get; set; }
    }
}