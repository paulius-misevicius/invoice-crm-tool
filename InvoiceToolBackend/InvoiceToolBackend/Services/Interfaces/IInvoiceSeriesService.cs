using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface IInvoiceSeriesService
    {
        Task<List<InvoiceSeriesResponse>> GetAllForSellerAsync(int sellerId);
    }
}
