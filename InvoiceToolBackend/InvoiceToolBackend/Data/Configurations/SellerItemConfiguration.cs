using InvoiceToolBackend.Data.SeedData;
using InvoiceToolBackend.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InvoiceToolBackend.Data.Configurations
{
    public class SellerItemConfiguration : IEntityTypeConfiguration<SellerItem>
    {
        public void Configure(EntityTypeBuilder<SellerItem> builder)
        {
            builder.HasData(SellerItemsSeedData.SellerItems);
        }
    }
}
