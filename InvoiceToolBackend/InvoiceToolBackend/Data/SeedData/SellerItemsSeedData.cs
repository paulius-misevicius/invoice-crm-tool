using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Data.SeedData
{
    public static class SellerItemsSeedData
    {
        public static SellerItem[] SellerItems => [
            new SellerItem
            {
                Id = 1,
                SellerId = 1,
                Name = "Software development",
                Price = 65.00m,
                IsDefault = true
            },
            new SellerItem
            {
                Id = 2,
                SellerId = 1,
                Name = "Technical consultation",
                Price = 50.00m,
                IsDefault = false
            },
            new SellerItem
            {
                Id = 3,
                SellerId = 1,
                Name = "Website maintenance",
                Price = 35.00m,
                IsDefault = false
            }
            ];
    }
}
