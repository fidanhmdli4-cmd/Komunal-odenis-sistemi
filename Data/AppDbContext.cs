using Microsoft.EntityFrameworkCore;
using KommunalOdemeSistemi.Models;

namespace KommunalOdemeSistemi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {

    }

    public DbSet<User> Users { get; set; }

    public DbSet<Bill> Bills { get; set; }

    public DbSet<Payment> Payments { get; set; }
}