using InvoiceToolBackend.Exceptions;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Extensions
{
    public static class QueryableExtensions
    {
        public static async Task<(List<T> Items, int Total)> ToPagedListAsync<T>(
            this IQueryable<T> query, int page, int limit)
        {
            if (limit < 1 || page < 1)
            {
                throw new BadRequestException("Limit and page must be equal to or greater than 1.");
            }

            var skip = (long)(page - 1) * limit;

            if (skip > int.MaxValue)
            {
                throw new BadRequestException("Limit or page values exceed the allowed range.");
            }

            var total = await query.CountAsync();
            var items = skip < total 
                ? await query.Skip((int)skip).Take(limit).ToListAsync()
                : [];

            return (items, total);
        }
    }
}
