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
            int sellerId, int page, int limit, string sortBy, string sortOrder)
        {
            var query = db.Invoices
                .AsNoTracking()
                .Include(i => i.InvoiceItems)
                .Where(i => i.SellerId == sellerId)
                .AsQueryable();

            query = sortBy.ToLowerInvariant() switch
            {
                "series" => query.OrderByDirection(sortOrder, i => i.InvoiceSeries)
                    .ThenBy(i => i.InvoiceNumber),
                "number" => query.OrderByDirection(sortOrder, i => i.InvoiceNumber),
                "customer" => query.OrderByDirection(sortOrder, i => i.Customer),
                "amount" => query.OrderByDirection(sortOrder, i => i.InvoiceItems.Sum(item => item.Price * item.Quantity)),
                _ => query.OrderByDirection(sortOrder, i => i.IssuedOn)
            };

            return await query.ToPagedListAsync(page, limit);
        }
    }
}
