using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class SellersRepository(ApplicationDbContext db) : ISellersRepository
    {
        public async Task<Seller?> FindSellerAsync(int id)
        {
            return await db.Sellers.FirstOrDefaultAsync(s => s.Id == id);
        }
    }
}
