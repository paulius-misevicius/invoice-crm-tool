using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface ISellerItemsService
    {
        Task<List<SellerItemResponse>> GetAllForSellerAsync(int sellerId);
        Task<SellerItemResponse> GetSellerDefaultAsync(int sellerId);
    }
}
