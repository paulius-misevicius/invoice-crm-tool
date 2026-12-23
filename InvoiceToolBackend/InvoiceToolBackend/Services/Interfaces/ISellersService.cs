using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface ISellersService
    {
        Task<SellerResponse> GetSellerAsync(int sellerId);
    }
}
