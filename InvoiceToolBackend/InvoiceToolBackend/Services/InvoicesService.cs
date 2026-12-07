using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using Mapster;

namespace InvoiceToolBackend.Services
{
    public class InvoicesService(IInvoicesRepository invoicesRepository) : IInvoicesService
    {
        public async Task<List<InvoiceResponse>> GetAllForSellerAsync(int sellerId)
        {
            var invoices = await invoicesRepository.GetAllForSellerAsync(sellerId);

            return invoices.Adapt<List<InvoiceResponse>>();
        }
    }
}
