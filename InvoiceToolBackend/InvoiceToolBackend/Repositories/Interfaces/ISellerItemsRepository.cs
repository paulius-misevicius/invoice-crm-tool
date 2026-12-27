using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface ISellerItemsRepository
    {
        Task<List<SellerItem>> GetAllForSellerAsync(int sellerId);
        Task<SellerItem?> GetSellerDefaultAsync(int sellerId);
    }
}
