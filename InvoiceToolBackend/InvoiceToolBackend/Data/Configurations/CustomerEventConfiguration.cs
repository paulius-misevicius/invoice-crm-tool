using InvoiceToolBackend.Data.SeedData;
using InvoiceToolBackend.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InvoiceToolBackend.Data.Configurations
{
    public class CustomerEventConfiguration : IEntityTypeConfiguration<CustomerEvent>
    {
        public void Configure(EntityTypeBuilder<CustomerEvent> builder)
        {
            builder.HasData(CustomerEventsSeedData.CustomerEvents);
        }
    }
}
