using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface ISellersRepository
    {
        Task<Seller?> FindSellerAsync(int id);
    }
}
