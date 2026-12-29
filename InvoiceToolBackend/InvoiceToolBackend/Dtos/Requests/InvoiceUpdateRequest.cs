using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Dtos.Requests
{
    public class InvoiceUpdateRequest
    {
        [Required]
        public int SellerId { get; set; }
        [Required]
        public int CustomerId { get; set; }
        [Required]
        [MaxLength(50)]
        public required string SeriesName { get; set; }
        [Required]
        [MaxLength(50)]
        public required string SellerName { get; set; }
        [Required]
        [MaxLength(200)]
        public string SellerAddress { get; set; } = string.Empty;
        [MaxLength(50)]
        public string SellerVATNumber { get; set; } = string.Empty;
        [Required]
        [MaxLength(50)]
        public string SellerRegistrationNumber { get; set; } = string.Empty;
        [Required]
        [MaxLength(50)]
        public required string CustomerName { get; set; }
        [MaxLength(200)]
        public string CustomerAddress { get; set; } = string.Empty;
        [MaxLength(50)]
        public string CustomerVATNumber { get; set; } = string.Empty;
        [MaxLength(50)]
        public string CustomerRegistrationNumber { get; set; } = string.Empty;
        [Required]
        [MinLength(1)]
        public List<InvoiceItemUpdateRequest> InvoiceItems { get; set; } = [];
    }
}
