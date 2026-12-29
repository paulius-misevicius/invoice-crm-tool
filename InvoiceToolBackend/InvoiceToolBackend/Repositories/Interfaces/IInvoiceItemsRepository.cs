using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface IInvoiceItemsRepository
    {
        void RemoveAllItems(IEnumerable<InvoiceItem> items); 
        void AddItems(List<InvoiceItem> items);
    }
}
