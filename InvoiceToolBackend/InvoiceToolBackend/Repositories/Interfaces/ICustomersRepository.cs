using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface ICustomersRepository
    {
        Task<List<Customer>> GetAllForSellerAsync(int sellerId);
    }
}
