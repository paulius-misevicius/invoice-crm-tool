using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using InvoiceToolBackend.Exceptions;
using Mapster;

namespace InvoiceToolBackend.Services
{
    public class SellerItemsService(
        ISellerItemsRepository sellerItemsRepository, ISellersRepository sellersRepository) : ISellerItemsService
    {
        public async Task<List<SellerItemResponse>> GetAllForSellerAsync(int sellerId)
        {
            if (await sellersRepository.FindSellerAsync(sellerId) is null)
            {
                throw new NotFoundException($"Seller with ID {sellerId} was not found.");
            }

            var sellerItems = await sellerItemsRepository.GetAllForSellerAsync(sellerId);

            return sellerItems.Adapt<List<SellerItemResponse>>();
        }
    }
}
