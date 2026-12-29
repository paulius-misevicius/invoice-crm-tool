using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class InvoiceItemsRepository(ApplicationDbContext db) : IInvoiceItemsRepository
    {
        public void RemoveAllItems(IEnumerable<InvoiceItem> items)
        {
            db.InvoiceItems.RemoveRange(items);
        }
        public void AddItems(List<InvoiceItem> items)
        {
            db.InvoiceItems.AddRange(items);
        }
    }
}
