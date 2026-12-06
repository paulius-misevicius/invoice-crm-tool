using InvoiceToolBackend.Entities;

namespace InvoiceToolBackend.Data.SeedData
{
    public static class CustomerEventsSeedData
    {
        public static CustomerEvent[] CustomerEvents => [
            new CustomerEvent
            {
                Id = 1,
                CustomerId = 1,
                Date = new DateTimeOffset(2026, 1, 10, 10, 0, 0, TimeSpan.Zero),
                Description = "Customer created"
            },
            new CustomerEvent
            {
                Id = 2,
                CustomerId = 1,
                Date = new DateTimeOffset(2026, 2, 1, 9, 0, 0, TimeSpan.Zero),
                Description = "First invoice issued"
            },
            new CustomerEvent
            {
                Id = 3,
                CustomerId = 2,
                Date = new DateTimeOffset(2026, 2, 15, 10, 0, 0, TimeSpan.Zero),
                Description = "Customer created"
            }
            ];
    }
}
