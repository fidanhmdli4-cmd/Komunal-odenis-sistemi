namespace KommunalOdemeSistemi.Models;

public class Bill
{
    public int Id { get; set; }

    public string ServiceType { get; set; } = string.Empty;

    public decimal Amount { get; set; }

    public DateTime DueDate { get; set; }

    public bool IsPaid { get; set; }

    public int UserId { get; set; }

    public User? User { get; set; }
}