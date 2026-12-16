using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface IInvoicesService
    {
        Task<PaginatedResponse<InvoiceResponse>> GetAllForSellerAsync(
            int sellerId, int page, int limit, string sortBy, string sortOrder
            );
    }
}
