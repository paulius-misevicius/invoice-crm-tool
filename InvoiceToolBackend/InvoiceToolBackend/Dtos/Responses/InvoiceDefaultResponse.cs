namespace InvoiceToolBackend.Dtos.Responses
{
    public class InvoiceDefaultResponse
    {
        public int? Id { get; set; }
        public int SellerId { get; set; }
        public int? CustomerId { get; set; }
        public required string SeriesName { get; set; }
        public decimal InvoiceAmount { get; set; }
        public int InvoiceNumber { get; set; }
        public DateTimeOffset IssuedOn { get; set; } = DateTimeOffset.UtcNow;
        public DateTimeOffset? UpdatedOn { get; set; }
        public required string SellerName { get; set; }
        public string SellerAddress { get; set; } = string.Empty;
        public string SellerVATNumber { get; set; } = string.Empty;
        public string SellerRegistrationNumber { get; set; } = string.Empty;
        public string? CustomerName { get; set; }
        public string? CustomerAddress { get; set; }
        public string? CustomerVATNumber { get; set; }
        public string? CustomerRegistrationNumber { get; set; }
        public required List<InvoiceItemResponse> InvoiceItems { get; set; }
    }
}
