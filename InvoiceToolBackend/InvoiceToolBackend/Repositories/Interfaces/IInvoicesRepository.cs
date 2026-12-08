using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface IInvoicesRepository
    {
        Task<List<Invoice>> GetAllForSellerAsync(int sellerId);
    }
}
