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
                    .Where(i => i.SellerId == sellerId && i.SeriesName == item.Name)
                    .OrderByDescending(i => i.InvoiceNumber)
                    .FirstAsync();

                item.NextInvoiceNumber = (lastInvoice?.InvoiceNumber ?? 0) + 1;
            }

            return series;
        }
        public async Task<InvoiceSeriesResponse?> GetSellerDefaultAsync(int sellerId)
        {
            var series = await db.InvoiceSeries
                .FirstOrDefaultAsync(s => s.SellerId == sellerId && s.IsDefault);

            if (series is null)
            {
                return null;
            }

            var lastInvoice = await db.Invoices
                .Where(i => i.SellerId == sellerId && i.SeriesName == series.Name)
                .OrderByDescending(i => i.InvoiceNumber)
                .FirstAsync();

            var response = series.Adapt<InvoiceSeriesResponse>();

            response.NextInvoiceNumber = (lastInvoice?.InvoiceNumber ?? 0) + 1;

            return response;
        }
    }
}
