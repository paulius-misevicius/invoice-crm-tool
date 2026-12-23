using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Exceptions;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using Mapster;

namespace InvoiceToolBackend.Services
{
    public class SellersService(ISellersRepository sellersRepository) : ISellersService
    {
        public async Task<SellerResponse> GetSellerAsync(int sellerId)
        {
            var seller = await sellersRepository.FindSellerAsync(sellerId) 
                ?? throw new NotFoundException($"Seller with ID {sellerId} was not found.");

            return seller.Adapt<SellerResponse>();
        }
    }
}
