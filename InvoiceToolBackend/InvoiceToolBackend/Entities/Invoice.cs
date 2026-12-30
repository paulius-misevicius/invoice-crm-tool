using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Entities
{
    [Index(nameof(SellerId), nameof(SeriesName), nameof(InvoiceNumber), IsUnique = true)]
    public class Invoice
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        public int CustomerId { get; set; }
        [MaxLength(50)]
        public required string SeriesName { get; set; }
        [Range(1, int.MaxValue)]
        public int InvoiceNumber { get; set; }
        public DateTimeOffset IssuedOn { get; set; }
        public DateTimeOffset? UpdatedOn { get; set; }
        [MaxLength(50)]
        public required string SellerName { get; set; }
        [MaxLength(200)]
        public string SellerAddress { get; set; } = string.Empty;
        [MaxLength(50)]
        public string SellerVATNumber { get; set; } = string.Empty;
        [MaxLength(50)]
        public string SellerRegistrationNumber { get; set; } = string.Empty;
        [MaxLength(50)]
        public required string CustomerName { get; set; }
        [MaxLength(200)]
        public string CustomerAddress { get; set; } = string.Empty;
        [MaxLength(50)]
        public string CustomerVATNumber { get; set; } = string.Empty;
        [MaxLength(50)]
        public string CustomerRegistrationNumber { get; set; } = string.Empty;
        public bool IsActive { get; set; } = true;
        public Seller Seller { get; set; } = null!;
        public Customer Customer { get; set; } = null!;
        public ICollection<InvoiceItem> InvoiceItems { get; set; } = new List<InvoiceItem>();
    }
}
