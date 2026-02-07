using Microsoft.EntityFrameworkCore;
using ProjectTaskAPI.Models;
using System.Collections.Generic;
using System.Reflection.Emit;

namespace ProjectTaskAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Project> Projects { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Project>(entity =>
            {
                entity.HasKey(p => p.Id);
                entity.Property(p => p.Name).IsRequired().HasMaxLength(100);
                entity.Property(p => p.Description).HasMaxLength(500);
                entity.Property(p => p.Status).IsRequired().HasDefaultValue("Pending");
                entity.Property(p => p.CreatedDate).HasDefaultValueSql("GETUTCDATE()");
            });
        }
    }
}