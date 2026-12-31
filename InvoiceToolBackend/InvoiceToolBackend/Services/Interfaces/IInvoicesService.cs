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
        byte[] GetInvoicePreview(InvoiceDocumentRequest request);
        Task<byte[]> DownloadInvoiceAsync(int invoiceId);
        Task<byte[]> DownloadInvoiceArchiveAsync(List<int> invoiceIds);
        Task<InvoiceResponse> UpdateInvoiceAsync(int invoiceId, InvoiceUpdateRequest request);
        Task<InvoiceDefaultResponse> GetDefaultSellerInvoiceAsync(int sellerId);
        Task<InvoiceResponse> CreateInvoiceAsync(InvoiceCreateRequest request);
    }
}
