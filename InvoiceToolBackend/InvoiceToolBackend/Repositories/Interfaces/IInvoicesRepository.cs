using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface IInvoicesRepository
    {
        Task<(List<Invoice> Invoices, int Total)> GetAllForSellerAsync(
            int sellerId, int page, int limit, string sortBy, string sortOrder);
    }
}
