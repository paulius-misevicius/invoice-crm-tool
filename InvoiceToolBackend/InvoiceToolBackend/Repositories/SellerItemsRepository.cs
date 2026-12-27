using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class SellerItemsRepository(ApplicationDbContext db) : ISellerItemsRepository
    {
        public async Task<List<SellerItem>> GetAllForSellerAsync(int sellerId)
        {
            return await db.SellerItems
                .Where(si => si.SellerId == sellerId)
                .ToListAsync();
        }
        public async Task<SellerItem?> GetSellerDefaultAsync(int sellerId)
        {
            return await db.SellerItems.FirstOrDefaultAsync(si => si.SellerId == sellerId && si.IsDefault);
        }
    }
}
