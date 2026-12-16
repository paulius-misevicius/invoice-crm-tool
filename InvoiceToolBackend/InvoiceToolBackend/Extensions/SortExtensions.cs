using System.Linq.Expressions;

namespace InvoiceToolBackend.Extensions
{
    public static class SortExtensions
    {
        public static IOrderedQueryable<T> OrderByDirection<T, TKey>(
            this IQueryable<T> query, string sortOrder, Expression<Func<T, TKey>> keySelector) =>
            sortOrder.Equals("desc", StringComparison.OrdinalIgnoreCase)
                ? query.OrderByDescending(keySelector)
                : query.OrderBy(keySelector);
    }
}
