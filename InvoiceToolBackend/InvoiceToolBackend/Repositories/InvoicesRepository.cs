using InvoiceToolBackend.Data;
using InvoiceToolBackend.Dtos.Queries;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Extensions;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InvoiceToolBackend.Repositories
{
    public class InvoicesRepository(ApplicationDbContext db, ITimeZoneService timeZoneService) : IInvoicesRepository
    {
        public async Task UpdateInvoiceAsync()
        {
            await db.SaveChangesAsync();
        }
        public async Task<Invoice?> GetInvoiceAsync(int invoiceId)
        {
            return await db.Invoices
                .Include(i => i.InvoiceItems)
                .FirstOrDefaultAsync(i => i.Id == invoiceId);
        }
        public async Task<(List<Invoice> Invoices, int Total)> GetAllForSellerAsync(
            int sellerId, PaginationQuery paginationQuery, SortQuery sortQuery, FilterQuery filterQuery)
        {
            var query = db.Invoices
                .AsNoTracking()
                .Include(i => i.InvoiceItems)
                .Where(i => i.SellerId == sellerId)
                .AsQueryable();

            if (filterQuery.Series is not null)
            {
                query = query.Where(i => filterQuery.Series.Contains(i.SeriesName));
            }
            if (filterQuery.Customer is not null)
            {
                query = query.Where(i => i.CustomerName.Contains(filterQuery.Customer));
            }
            if (filterQuery.MinAmount is not null)
            {
                query = query.Where(i => i.InvoiceItems.Sum(item => item.Price * item.Quantity) >= filterQuery.MinAmount);
            }
            if (filterQuery.MaxAmount is not null)
            {
                query = query.Where(i => i.InvoiceItems.Sum(item => item.Price * item.Quantity) <= filterQuery.MaxAmount);
            }

            var timeZone = TimeZoneInfo.FindSystemTimeZoneById(
                timeZoneService.GetTimeZoneId() ?? "Europe/Vilnius");

            if (filterQuery.DateFrom is not null)
            {
                var localStart = filterQuery.DateFrom.Value.ToDateTime(TimeOnly.MinValue);
                var startUtc = new DateTimeOffset(
                    TimeZoneInfo.ConvertTimeToUtc(localStart, timeZone));

                query = query.Where(i => i.IssuedOn >= startUtc);
            }
            if (filterQuery.DateTo is not null)
            {
                var localEnd = filterQuery.DateTo.Value
                    .AddDays(1)
                    .ToDateTime(TimeOnly.MinValue);
                var endUtc = new DateTimeOffset(
                    TimeZoneInfo.ConvertTimeToUtc(localEnd, timeZone));

                query = query.Where(i => i.IssuedOn < endUtc);
            }

            query = sortQuery.SortBy.ToLowerInvariant() switch
            {
                "series" => query.OrderByDirection(sortQuery.SortOrder, i => i.SeriesName)
                    .ThenBy(i => i.InvoiceNumber),
                "number" => query.OrderByDirection(sortQuery.SortOrder, i => i.InvoiceNumber),
                "customer" => query.OrderByDirection(sortQuery.SortOrder, i => i.Customer),
                "amount" => query.OrderByDirection(sortQuery.SortOrder, i => i.InvoiceItems.Sum(item => item.Price * item.Quantity)),
                _ => query.OrderByDirection(sortQuery.SortOrder, i => i.IssuedOn)
            };

            return await query.ToPagedListAsync(paginationQuery.Page, paginationQuery.Limit);
        }
    }
}
