using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Enums;

namespace InvoiceToolBackend.Entities
{
    public class Customer
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        [MaxLength(50)]
        public required string Name { get; set; }
        [MaxLength(200)]
        public string Address { get; set; } = string.Empty;
        [MaxLength(50)]
        public string RegistrationNumber { get; set; } = string.Empty;
        [MaxLength(50)]
        public string VATNumber { get; set; } = string.Empty;
        public DateTimeOffset CreatedOn { get; set; } = DateTimeOffset.Now;
        [EnumDataType(typeof(ContactPlatform))]
        public ContactPlatform ContactPlatform { get; set; }
        [MaxLength(50)]
        public string ContactName { get; set; } = string.Empty;
        public bool IsActive { get; set; } = true;
        public Seller Seller { get; set; } = null!;
    }
}
