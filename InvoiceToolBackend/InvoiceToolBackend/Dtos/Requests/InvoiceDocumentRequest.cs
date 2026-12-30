using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Dtos.Requests
{
    public class InvoiceDocumentRequest
    {
        private static string Normalize(string? value)
        {
            return string.IsNullOrWhiteSpace(value) ? "-" : value.Trim();
        }

        [Required]
        public required string SeriesName { get; set; }
        [Required]
        [Range(1, int.MaxValue)]
        public int InvoiceNumber { get; set; }
        public DateTimeOffset IssuedOn { get; set; }
        [Required]
        [MaxLength(50)]
        public required string SellerName { get; set; }
        [Required]
        [MaxLength(200)]
        public string SellerAddress { get; set => field = Normalize(value); } = "-";
        [MaxLength(50)]
        public string SellerVATNumber { get; set => field = Normalize(value); } = "-";
        [Required]
        [MaxLength(50)]
        public string SellerRegistrationNumber { get; set => field = Normalize(value); } = "-";
        [MaxLength(50)]
        public string CustomerName { get; set => field = Normalize(value); } = "-";
        [MaxLength(200)]
        public string CustomerAddress { get; set => field = Normalize(value); } = "-";
        [MaxLength(50)]
        public string CustomerVATNumber { get; set => field = Normalize(value); } = "-";
        [MaxLength(50)]
        public string CustomerRegistrationNumber { get; set => field = Normalize(value); } = "-";
        [Required]
        [MinLength(1)]
        public required List<InvoiceItemPreviewRequest> InvoiceItems { get; set; }
    }
}
