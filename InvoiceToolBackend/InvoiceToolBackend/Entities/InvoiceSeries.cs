using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Entities
{
    [Index(nameof(SellerId), nameof(Name), IsUnique = true)]
    public class InvoiceSeries
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        [MaxLength(50)]
        public required string Name { get; set; }
        public bool IsDefault { get; set; }
        public Seller Seller { get; set; } = null!;
    }
}
