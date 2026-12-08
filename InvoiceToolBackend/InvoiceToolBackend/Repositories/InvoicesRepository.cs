using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class InvoicesRepository(ApplicationDbContext db) : IInvoicesRepository
    {
        public async Task<List<Invoice>> GetAllForSellerAsync(int sellerId)
        {
            return await db.Invoices
                .Where(i => i.SellerId == sellerId)
                .ToListAsync();
        }
    }
}
