using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using TypewriterApp.Server.DB;

public class ApplicationDbContext : IdentityDbContext<IdentityUser>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<PlayerStatistics> PlayerStatistics { get; set; }

    protected override void OnModelCreating(ModelBuilder builder) //makes sure the cardinality is one to one
    {
        base.OnModelCreating(builder);

        builder.Entity<PlayerStatistics>()
            .HasOne(p => p.User)
            .WithOne()
            .HasForeignKey<PlayerStatistics>(p => p.UserId);
    }
}