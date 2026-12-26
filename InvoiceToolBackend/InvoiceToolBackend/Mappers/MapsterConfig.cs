using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Entities;
using Mapster;

namespace InvoiceToolBackend.Mappers
{
    public static class MapsterConfig
    {
        public static void Register(TypeAdapterConfig config)
        {
            config.NewConfig<InvoiceSeries, InvoiceSeriesResponse>();
            config.NewConfig<SellerItem, SellerItemResponse>();
            config.NewConfig<Customer, CustomerResponse>();
            config.NewConfig<Seller, SellerResponse>();
            config.NewConfig<Invoice, InvoiceResponse>()
                .Map(
                    dest => dest.InvoiceAmount,
                    src => src.InvoiceItems.Sum(item => item.Price * item.Quantity));

            config.Compile();
        }
    }
}
