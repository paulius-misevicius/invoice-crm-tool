namespace InvoiceToolBackend.Dtos.Responses
{
    public class InvoiceSeriesResponse
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        public required string Name { get; set; }
        public bool IsDefault { get; set; }
        public int NextInvoiceNumber { get; set; } = 0;
    }
}
