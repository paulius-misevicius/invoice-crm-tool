using System.ComponentModel.DataAnnotations;

namespace InvoiceToolBackend.Entities
{
    public class Seller
    {
        public int Id { get; set; }
        public string UserId { get; set; } = null!;
        [MaxLength(50)]
        public required string Name { get; set; }
        [MaxLength(200)]
        public string Address { get; set; } = string.Empty;
        [MaxLength(50)]
        public string RegistrationNumber { get; set; } = string.Empty;
        [MaxLength(50)]
        public string VATNumber { get; set; } = string.Empty;
        public bool IsActive { get; set; } = true;
        public User User { get; set; } = null!;
    }
}
