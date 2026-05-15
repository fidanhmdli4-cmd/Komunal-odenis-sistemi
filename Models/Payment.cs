namespace KommunalOdemeSistemi.Models;

public class Payment
{
    public int Id { get; set; }

    public decimal Amount { get; set; }

    public DateTime PaymentDate { get; set; }

    public string PaymentMethod { get; set; } = string.Empty;

    public int BillId { get; set; }

    public Bill? Bill { get; set; }
}