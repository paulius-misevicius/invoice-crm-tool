using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface ISellerInvoiceSeriesService
    {
        Task<List<SellerInvoiceSeriesResponse>> GetAllForSellerAsync(int sellerId);
    }
}
