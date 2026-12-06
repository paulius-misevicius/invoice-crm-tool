using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Enums;

namespace InvoiceToolBackend.Data.SeedData
{
    public static class CustomersSeedData
    {
        public static Customer[] Customers => [
            new Customer
            {
                Id = 1,
                SellerId = 1,
                Name = "UAB Tech Solutions",
                Address = "Konstitucijos pr. 21, Vilnius",
                RegistrationNumber = "302987654",
                VATNumber = "LT100098765432",
                CreatedOn = new DateTimeOffset(2026, 1, 10, 10, 0, 0, TimeSpan.Zero),
                ContactPlatform = ContactPlatform.Facebook,
                ContactName = "Jonas Petrauskas",
                IsActive = true
            },
            new Customer
            {
                Id = 2,
                SellerId = 1,
                Name = "UAB Green Energy",
                Address = "Laisvės al. 50, Kaunas",
                RegistrationNumber = "304567891",
                VATNumber = "LT100045678912",
                CreatedOn = new DateTimeOffset(2026, 2, 15, 10, 0, 0, TimeSpan.Zero),
                ContactPlatform = ContactPlatform.Instagram,
                ContactName = "Aistė Kazlauskienė",
                IsActive = true
            },
            new Customer
            {
                Id = 3,
                SellerId = 1,
                Name = "MB Creative Studio",
                Address = "Pilies g. 5, Klaipėda",
                RegistrationNumber = "306123789",
                VATNumber = "",
                CreatedOn = new DateTimeOffset(2026, 3, 5, 10, 0, 0, TimeSpan.Zero),
                ContactPlatform = ContactPlatform.Email,
                ContactName = "Mantas Jankauskas",
                IsActive = true
            }
            ];
    }
}
