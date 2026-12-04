using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Entities
{
    public class InvoiceItem
    {
        public int Id { get; set; }
        public int InvoiceId { get; set; }
        [Range(1, int.MaxValue)]
        public int LineNumber { get; set; }
        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }
        [MaxLength(100)]
        public required string Name { get; set; }
        [Range(0, (double)decimal.MaxValue)]
        [Precision(18, 2)]
        public decimal Price { get; set; }
        public Invoice Invoice { get; set; } = null!;
    }
}
