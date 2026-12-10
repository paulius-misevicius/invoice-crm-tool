using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Entities;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Dtos.Responses
{
    public class InvoiceItemResponse
    {
        public int Id { get; set; }
        public int LineNumber { get; set; }
        public int Quantity { get; set; }
        public required string Name { get; set; }
        public decimal Price { get; set; }
    }
}
