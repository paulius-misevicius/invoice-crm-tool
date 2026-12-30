using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Dtos.Requests
{
    public class InvoiceCreateRequest
    {
        [Required]
        public int SellerId { get; set; }
        [Required]
        public int CustomerId { get; set; }
        [Required]
        public required string SeriesName { get; set; }
        [Required]
        [Range(1, int.MaxValue)]
        public int InvoiceNumber { get; set; }
        public DateTimeOffset IssuedOn { get; set; } = DateTimeOffset.UtcNow;
        [Required]
        [MaxLength(50)]
        public required string SellerName { get; set; }
        [Required]
        [MaxLength(200)]
        public required string SellerAddress { get; set; }
        [MaxLength(50)]
        public string SellerVATNumber { get; set; } = String.Empty;
        [Required]
        [MaxLength(50)]
        public required string SellerRegistrationNumber { get; set; }
        [Required]
        [MaxLength(50)]
        public required string CustomerName { get; set; }
        [MaxLength(200)]
        public string CustomerAddress { get; set; } = String.Empty;
        [MaxLength(50)]
        public string CustomerVATNumber { get; set; } = String.Empty;
        [MaxLength(50)]
        public string CustomerRegistrationNumber { get; set; } = String.Empty;
        [Required]
        [MinLength(1)]
        public required List<InvoiceItemCreateRequest> InvoiceItems { get; set; }
    }
}
