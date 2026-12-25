using InvoiceToolBackend.Data.SeedData;
using InvoiceToolBackend.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace InvoiceToolBackend.Data.Configurations
{
    public class InvoiceSeriesConfiguration : IEntityTypeConfiguration<InvoiceSeries>
    {
        public void Configure(EntityTypeBuilder<InvoiceSeries> builder)
        {
            builder.HasData(InvoiceSeriesSeedData.InvoiceSeries);
        }
    }
}
