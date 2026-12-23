using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Dtos.Responses
{
    public class SellerResponse
    {
        public int Id { get; set; }
        [MaxLength(50)]
        public required string Name { get; set; }
        [MaxLength(200)]
        public string Address { get; set; } = string.Empty;
        [MaxLength(50)]
        public string RegistrationNumber { get; set; } = string.Empty;
        [MaxLength(50)]
        public string VATNumber { get; set; } = string.Empty;
    }
}
