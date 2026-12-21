using InvoiceToolBackend.Dtos.Queries;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Exceptions;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using Mapster;

namespace InvoiceToolBackend.Services
{
    public class InvoicesService(IInvoicesRepository invoicesRepository, ISellersRepository sellersRepository) : IInvoicesService
    {
        public async Task<PaginatedResponse<InvoiceResponse>> GetAllForSellerAsync(
            int sellerId, PaginationQuery paginationQuery, SortQuery sortQuery, FilterQuery filterQuery)
        {
            if (await sellersRepository.FindSellerAsync(sellerId) is null)
            {
                throw new NotFoundException($"Seller with ID {sellerId} was not found.");
            }

            var (invoices, total) = await invoicesRepository.GetAllForSellerAsync(
                sellerId, paginationQuery, sortQuery, filterQuery);

            return new PaginatedResponse<InvoiceResponse>(
                invoices.Adapt<List<InvoiceResponse>>(), total, paginationQuery.Page, paginationQuery.Limit);
        }
    }
}
