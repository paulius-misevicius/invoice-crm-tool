using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Repositories.Interfaces
{
    public interface ISellerInvoiceSeriesRepository
    {
        Task<List<SellerInvoiceSeries>> GetAllForSellerAsync(int sellerId);
    }
}
