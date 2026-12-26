namespace InvoiceToolBackend.Dtos.Responses
{
    public class SellerItemResponse
    {
        public int Id { get; set; }
        public int SellerId { get; set; }
        public required string Name { get; set; }
        public decimal Price { get; set; }
        public bool IsDefault { get; set; } = false;
    }
}
