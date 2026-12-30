using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class CustomersRepository(ApplicationDbContext db) : ICustomersRepository
    {
        public async Task<List<Customer>> GetAllForSellerAsync(int sellerId)
        {
            return await db.Customers
                .Where(c => c.SellerId == sellerId && c.IsActive)
                .ToListAsync();
        }
        public async Task<Customer?> FindCustomerAsync(int customerId)
        {
            return await db.Customers.FindAsync(customerId);
        }
    }
}
