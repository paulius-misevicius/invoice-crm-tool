using InvoiceToolBackend.Dtos.Requests;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Entities;
using Mapster;

namespace InvoiceToolBackend.Mappers
{
    public static class MapsterConfig
    {
        public static void Register(TypeAdapterConfig config)
        {
            config.NewConfig<InvoiceItemCreateRequest, InvoiceItem>();
            config.NewConfig<InvoiceCreateRequest, Invoice>();
            config.NewConfig<SellerItem, InvoiceItemResponse>()
                .Map(dest => dest.Id, _ => 1)
                .Map(dest => dest.LineNumber, _ => 1)
                .Map(dest => dest.Quantity, _ => 1);
            config.NewConfig<InvoiceSeries, InvoiceSeriesResponse>();
            config.NewConfig<InvoiceUpdateRequest, Invoice>()
                .Ignore(dest => dest.Id)
                .Ignore(dest => dest.IssuedOn)
                .Ignore(dest => dest.InvoiceNumber)
                .Map(dest => dest.UpdatedOn, _ => DateTimeOffset.UtcNow);
            config.NewConfig<InvoiceItemUpdateRequest, InvoiceItem>();
            config.NewConfig<SellerItem, SellerItemResponse>();
            config.NewConfig<Customer, CustomerResponse>();
            config.NewConfig<Seller, SellerResponse>();
            config.NewConfig<Invoice, InvoiceDocumentRequest>();
            config.NewConfig<Invoice, InvoiceResponse>()
                .Map(
                    dest => dest.InvoiceAmount,
                    src => src.InvoiceItems.Sum(item => item.Price * item.Quantity));

            config.Compile();
        }
    }
}
