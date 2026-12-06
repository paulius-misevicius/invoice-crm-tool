using InvoiceToolBackend.Data.SeedData;
using InvoiceToolBackend.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InvoiceToolBackend.Data.Configurations
{
    public class SellerInvoiceSeriesConfiguration : IEntityTypeConfiguration<SellerInvoiceSeries>
    {
        public void Configure(EntityTypeBuilder<SellerInvoiceSeries> builder)
        {
            builder.HasData(SellerInvoiceSeriesSeedData.SellerInvoiceSeries);
        }
    }
}
