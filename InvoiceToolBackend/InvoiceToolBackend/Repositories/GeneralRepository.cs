using InvoiceToolBackend.Data;
using InvoiceToolBackend.Repositories.Interfaces;

namespace InvoiceToolBackend.Repositories
{
    public class GeneralRepository(ApplicationDbContext db) : IGeneralRepository
    {
        public async Task SaveChangesAsync()
        {
            await db.SaveChangesAsync();
        }
    }
}
