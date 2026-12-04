using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Entities
{
    public class InvoiceItem
    {
        public int Id { get; set; }
        public int InvoiceId { get; set; }
        public int LineNumber { get; set; }
        public int Quantity { get; set; }
        [MaxLength(100)]
        public required string Name { get; set; }
        public decimal Price { get; set; }
        public Invoice Invoice { get; set; } = null!;
    }
}
