namespace InvoiceToolBackend.Dtos.Responses
{
    public class PaginatedResponse<T>(List<T> data, int total, int page, int limit)
    {
        public List<T> Data { get; } = data;
        public int Total { get; } = total;
        public int Page { get; } = page;
        public int Limit { get; } = limit;
        public int TotalPages { get; } = (int)Math.Ceiling(total / (double)limit);
    }
}
