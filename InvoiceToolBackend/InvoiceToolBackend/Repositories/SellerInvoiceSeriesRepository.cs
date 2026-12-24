using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class SellerInvoiceSeriesRepository(ApplicationDbContext db) : ISellerInvoiceSeriesRepository
    {
        public async Task<List<SellerInvoiceSeries>> GetAllForSellerAsync(int sellerId)
        {
            return await db.SellerInvoiceSeries
                .Where(s => s.SellerId == sellerId)
                .ToListAsync();
        }
    }
}
