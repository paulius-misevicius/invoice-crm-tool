using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface IInvoiceSeriesRepository
    {
        Task<List<InvoiceSeriesResponse>> GetAllForSellerAsync(int sellerId);
    }
}
