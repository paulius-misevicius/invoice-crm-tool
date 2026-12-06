using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Data.SeedData
{
    public static class SellersSeedData
    {
        public static Seller[] Sellers => [
            new Seller {
                Id = 1,
                UserId = "76b15cef-9ab7-4163-82fd-edaa6b1e38c1",
                Name = "Baltic Software Solutions",
                Address = "Vilniaus g. 10, Vilnius, LT-01119",
                RegistrationNumber = "305123456",
                VATNumber = "LT100012345678",
                IsActive = true
            }
            ];
    }
}
