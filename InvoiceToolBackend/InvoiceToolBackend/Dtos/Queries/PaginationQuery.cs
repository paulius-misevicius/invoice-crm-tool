using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Dtos.Queries
{
    public class PaginationQuery
    {
        [Range(1, int.MaxValue)]
        public int Page { get; set; } = 1;
        [Range(1, 100)]
        public int Limit { get; set; } = 10;
    }
}
