using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class InvoiceSeriesRepository(ApplicationDbContext db) : IInvoiceSeriesRepository
    {
        public async Task<List<InvoiceSeries>> GetAllForSellerAsync(int sellerId)
        {
            return await db.InvoiceSeries
                .Where(s => s.SellerId == sellerId)
                .ToListAsync();
        }
    }
}
