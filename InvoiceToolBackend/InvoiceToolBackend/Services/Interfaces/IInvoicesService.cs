using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface IInvoicesService
    {
        Task<List<InvoiceResponse>> GetAllForSellerAsync(int sellerId);
    }
}
