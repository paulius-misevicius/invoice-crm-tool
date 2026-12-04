using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Entities
{
    [Index(nameof(SellerId), nameof(Name), nameof(Price), IsUnique = true)]
    public class SellerItem
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        [MaxLength(100)]
        public required string Name { get; set; }
        [Range(0, (double)decimal.MaxValue)]
        [Precision(18, 2)]
        public decimal Price { get; set; }
        public bool IsDefault { get; set; } = false; 
        public Seller Seller { get; set; } = null!;
    }
}
