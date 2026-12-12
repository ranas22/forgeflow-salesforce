using ForgeFlow.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ForgeFlow.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Lead> Leads => Set<Lead>();
    public DbSet<LeadReply> LeadReplies => Set<LeadReply>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Lead>(entity =>
        {
            entity.ToTable("Leads");
            entity.HasKey(item => item.Id);
            entity.Property(item => item.FullName).HasMaxLength(120).IsRequired();
            entity.Property(item => item.Email).HasMaxLength(180).IsRequired();
            entity.Property(item => item.Company).HasMaxLength(160).IsRequired();
            entity.Property(item => item.RoleTitle).HasMaxLength(120);
            entity.Property(item => item.ServiceNeeded).HasMaxLength(160).IsRequired();
            entity.Property(item => item.BudgetRange).HasMaxLength(80);
            entity.Property(item => item.Timeline).HasMaxLength(80);
            entity.Property(item => item.Message).HasMaxLength(4000).IsRequired();
            entity.Property(item => item.Status).HasConversion<string>().HasMaxLength(40).IsRequired();
            entity.HasIndex(item => item.Status);
            entity.HasIndex(item => item.CreatedAt);
        });

        modelBuilder.Entity<LeadReply>(entity =>
        {
            entity.ToTable("LeadReplies");
            entity.HasKey(item => item.Id);
            entity.Property(item => item.Subject).HasMaxLength(240).IsRequired();
            entity.Property(item => item.Body).HasMaxLength(10000).IsRequired();
            entity.Property(item => item.DeliveryStatus).HasConversion<string>().HasMaxLength(20).IsRequired();
            entity.HasOne(item => item.Lead)
                .WithMany(item => item.Replies)
                .HasForeignKey(item => item.LeadId)
                .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
