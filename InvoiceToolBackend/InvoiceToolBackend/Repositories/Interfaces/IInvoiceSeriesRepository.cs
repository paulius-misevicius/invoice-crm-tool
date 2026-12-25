using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface IInvoiceSeriesRepository
    {
        Task<List<InvoiceSeries>> GetAllForSellerAsync(int sellerId);
    }
}
