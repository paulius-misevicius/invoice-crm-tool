using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using InvoiceToolBackend.Exceptions;
using Mapster;
using InvoiceToolBackend.Dtos.Responses;

namespace InvoiceToolBackend.Services
{
    public class InvoiceSeriesService(
        IInvoiceSeriesRepository invoiceSeriesRepository, ISellersRepository sellersRepository) 
        : IInvoiceSeriesService
    {
        public async Task<List<InvoiceSeriesResponse>> GetAllForSellerAsync(int sellerId)
        {
            if (await sellersRepository.FindSellerAsync(sellerId) is null) {
                throw new NotFoundException($"Seller with ID {sellerId} was not found.");
            }

            var invoiceSeries = await invoiceSeriesRepository.GetAllForSellerAsync(sellerId);

            return invoiceSeries.Adapt<List<InvoiceSeriesResponse>>();
        }
    }
}
