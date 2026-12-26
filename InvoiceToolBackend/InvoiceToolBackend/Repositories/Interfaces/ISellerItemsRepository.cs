using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface ISellerItemsRepository
    {
        Task<List<SellerItem>> GetAllForSellerAsync(int sellerId);
    }
}
