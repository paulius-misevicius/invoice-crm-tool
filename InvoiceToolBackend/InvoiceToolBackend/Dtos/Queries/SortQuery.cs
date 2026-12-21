namespace InvoiceToolBackend.Dtos.Queries
{
    public class SortQuery
    {
        public string SortBy { get; set; } = "date";
        public string SortOrder { get; set; } = "desc";
    }
}
