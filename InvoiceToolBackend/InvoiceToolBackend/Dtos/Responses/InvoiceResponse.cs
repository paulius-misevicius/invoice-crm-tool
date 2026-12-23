namespace InvoiceToolBackend.Dtos.Responses
{
    public class InvoiceResponse
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        public int CustomerId { get; set; }
        public required string InvoiceSeries { get; set; }
        public int InvoiceNumber { get; set; }
        public decimal InvoiceAmount { get; set; }
        public DateTimeOffset IssuedOn { get; set; }
        public DateTimeOffset UpdatedOn { get; set; }
        public required string SellerName { get; set; }
        public string SellerAddress { get; set; } = string.Empty;
        public string SellerVATNumber { get; set; } = string.Empty;
        public string SellerRegistrationNumber { get; set; } = string.Empty;
        public required string CustomerName { get; set; }
        public string CustomerAddress { get; set; } = string.Empty;
        public string CustomerVATNumber { get; set; } = string.Empty;
        public string CustomerRegistrationNumber { get; set; } = string.Empty;
        public List<InvoiceItemResponse> InvoiceItems { get; set; } = [];
    }
}
