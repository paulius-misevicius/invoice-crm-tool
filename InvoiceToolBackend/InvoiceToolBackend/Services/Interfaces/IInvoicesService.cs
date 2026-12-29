using InvoiceToolBackend.Dtos.Queries;
using InvoiceToolBackend.Dtos.Requests;
using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface IInvoicesService
    {
        Task<PaginatedResponse<InvoiceResponse>> GetAllForSellerAsync(
            int sellerId, PaginationQuery paginationQuery, SortQuery sortQuery, FilterQuery filterQuery);
        Task<InvoiceResponse> GetInvoiceAsync(int invoiceId);
        byte[] GetInvoicePreview(InvoicePreviewRequest request);
        Task<InvoiceResponse> UpdateInvoiceAsync(int invoiceId, InvoiceUpdateRequest request);
    }
}
