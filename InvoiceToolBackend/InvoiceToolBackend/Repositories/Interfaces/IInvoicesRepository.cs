using InvoiceToolBackend.Dtos.Queries;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface IInvoicesRepository
    {
        Task<(List<Invoice> Invoices, int Total)> GetAllForSellerAsync(
            int sellerId, PaginationQuery paginationQuery, SortQuery sortQuery, FilterQuery filterQuery);
        Task<Invoice?> GetInvoiceAsync(int invoiceId);
        void AddInvoice(Invoice invoice);
    }
}
