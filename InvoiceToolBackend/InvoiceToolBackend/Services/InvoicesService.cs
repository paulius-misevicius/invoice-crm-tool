using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Exceptions;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using Mapster;

namespace InvoiceToolBackend.Services
{
    public class InvoicesService(IInvoicesRepository invoicesRepository, ISellersRepository sellersRepository) : IInvoicesService
    {
        public async Task<List<InvoiceResponse>> GetAllForSellerAsync(int sellerId)
        {
            if (await sellersRepository.FindSellerAsync(sellerId) is null)
            {
                throw new NotFoundException($"Seller with ID {sellerId} was not found.");
            }

            var invoices = await invoicesRepository.GetAllForSellerAsync(sellerId);

            return invoices.Adapt<List<InvoiceResponse>>();
        }
    }
}
