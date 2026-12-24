namespace InvoiceToolBackend.Dtos.Responses
{
    public class SellerInvoiceSeriesResponse
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        public required string InvoiceSeries { get; set; }
        public bool IsDefault { get; set; }
    }
}
