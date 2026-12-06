using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Data.SeedData
{
    public static class SellerInvoiceSeriesSeedData
    {
        public static SellerInvoiceSeries[] SellerInvoiceSeries => [
            new SellerInvoiceSeries {
                Id = 1,
                SellerId = 1,
                InvoiceSeries = "LT",
                IsDefault = true
            }
            ];
    }
}
