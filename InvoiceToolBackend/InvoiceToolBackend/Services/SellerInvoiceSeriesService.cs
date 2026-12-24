using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using InvoiceToolBackend.Exceptions;
using Mapster;
using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services
{
    public class SellerInvoiceSeriesService(
        ISellerInvoiceSeriesRepository sellerInvoiceSeriesRepository, ISellersRepository sellersRepository) 
        : ISellerInvoiceSeriesService
    {
        public async Task<List<SellerInvoiceSeriesResponse>> GetAllForSellerAsync(int sellerId)
        {
            if (await sellersRepository.FindSellerAsync(sellerId) is null) {
                throw new NotFoundException($"Seller with ID {sellerId} was not found.");
            }

            var invoiceSeries = await sellerInvoiceSeriesRepository.GetAllForSellerAsync(sellerId);

            return invoiceSeries.Adapt<List<SellerInvoiceSeriesResponse>>();
        }
    }
}
