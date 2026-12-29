using InvoiceToolBackend.Data;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Mapster;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class InvoiceSeriesRepository(ApplicationDbContext db) : IInvoiceSeriesRepository
    {
        public async Task<List<InvoiceSeriesResponse>> GetAllForSellerAsync(int sellerId)
        {
            var series = await db.InvoiceSeries
                .Where(s => s.SellerId == sellerId)
                .Select(s => s.Adapt<InvoiceSeriesResponse>())
                .ToListAsync();

            foreach (var item in series)
            {
                var lastInvoice = await db.Invoices
                    .Where(i => i.SeriesName == item.Name)
                    .OrderByDescending(i => i.InvoiceNumber)
                    .FirstAsync();

                item.NextInvoiceNumber = (lastInvoice?.InvoiceNumber ?? 0) + 1;
            }

            return series;
        }
    }
}
