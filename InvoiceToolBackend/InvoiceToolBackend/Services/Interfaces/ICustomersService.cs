using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface ICustomersService
    {
        Task<List<CustomerResponse>> GetAllForSellerAsync(int sellerId);
    }
}
