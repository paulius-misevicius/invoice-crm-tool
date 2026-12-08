using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Entities
{
    public class CustomerEvent
    {
        public int Id { get; set; }
        public int CustomerId { get; set; }
        public DateTimeOffset Date { get; set; }
        [MaxLength(100)]
        public required string Description { get; set; }
        public Customer Customer { get; set; } = null!;
    }
}
