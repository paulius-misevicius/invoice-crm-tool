using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Entities
{
    public class SellerInvoiceSeries
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        [MaxLength(50)]
        public required string InvoiceSeries { get; set; }
        public bool IsDefault { get; set; }
        public Seller Seller { get; set; } = null!;
    }
}
