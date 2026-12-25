using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Dtos.Responses
{
    public class SellerResponse
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        public string Address { get; set; } = string.Empty;
        public string RegistrationNumber { get; set; } = string.Empty;
        public string VATNumber { get; set; } = string.Empty;
    }
}
