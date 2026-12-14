using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Extensions;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class InvoicesRepository(ApplicationDbContext db) : IInvoicesRepository
    {
        public async Task<(List<Invoice> Invoices, int Total)> GetAllForSellerAsync(
            int sellerId, int page, int limit)
        {
            var query = db.Invoices
                .AsNoTracking()
                .Include(i => i.InvoiceItems)
                .Where(i => i.SellerId == sellerId)
                .AsQueryable();

            return await query.ToPagedListAsync(page, limit);
        }
    }
}
