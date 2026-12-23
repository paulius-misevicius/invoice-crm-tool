using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Enums;

namespace InvoiceToolBackend.Dtos.Responses
{
    public class CustomerResponse
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        public required string Name { get; set; }
        public required string Address { get; set; }
        public required string RegistrationNumber { get; set; }
        public required string VATNumber { get; set; }
        public DateTimeOffset CreatedOn { get; set; }
        public ContactPlatform ContactPlatform { get; set; }
        public required string ContactName { get; set; }
        public bool IsActive { get; set; }
    }
}
