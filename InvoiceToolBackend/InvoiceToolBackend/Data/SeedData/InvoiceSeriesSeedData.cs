using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Data.SeedData
{
    public static class InvoiceSeriesSeedData
    {
        public static InvoiceSeries[] InvoiceSeries => [
            new InvoiceSeries {
                Id = 1,
                SellerId = 1,
                Name = "LT",
                IsDefault = true
            }
            ];
    }
}
