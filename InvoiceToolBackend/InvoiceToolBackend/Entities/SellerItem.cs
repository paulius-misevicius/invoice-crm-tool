using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Entities
{
    public class SellerItem
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        [MaxLength(100)]
        public required string Name { get; set; }
        public decimal Price { get; set; }
        public bool IsDefault { get; set; } = false; 
        public Seller Seller { get; set; } = null!;
    }
}
