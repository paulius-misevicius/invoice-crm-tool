using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Dtos.Requests
{
    public class InvoiceItemPreviewRequest
    {
        [Required]
        [Range(1, int.MaxValue)]
        public int LineNumber { get; set; }
        [Required]
        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }
        [Required]
        [MaxLength(100)]
        public required string Name { get; set; }
        [Required]
        [Range(0, (double)decimal.MaxValue)]
        [Precision(18, 2)]
        public decimal Price { get; set; }
    }
}
