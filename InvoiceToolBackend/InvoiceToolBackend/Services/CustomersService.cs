using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using InvoiceToolBackend.Exceptions;
using Mapster;

namespace InvoiceToolBackend.Services
{
    public class CustomersService(ICustomersRepository customersRepository, ISellersRepository sellersRepository) : ICustomersService
    {
        public async Task<List<CustomerResponse>> GetAllForSellerAsync(int sellerId)
        {
            if (await sellersRepository.FindSellerAsync(sellerId) is null)
            {
                throw new NotFoundException($"Seller with ID {sellerId} was not found.");
            }

            var customers = await customersRepository.GetAllForSellerAsync(sellerId);

            return customers.Adapt<List<CustomerResponse>>();
        }
    }
}
