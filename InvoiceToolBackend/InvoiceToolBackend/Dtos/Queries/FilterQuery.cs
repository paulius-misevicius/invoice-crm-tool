using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Dtos.Queries
{
    public class FilterQuery
    {
        public List<string>? Series { get; set; }
        public string? Customer { get; set; }
        [Range(0, (double)decimal.MaxValue)]
        public decimal? MinAmount { get; set; }
        [Range(0, (double)decimal.MaxValue)]
        public decimal? MaxAmount { get; set; }
        public DateOnly? DateFrom { get; set; }
        public DateOnly? DateTo { get; set; }
    }
}
