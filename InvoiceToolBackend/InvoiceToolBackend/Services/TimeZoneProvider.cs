using InvoiceToolBackend.Services.Interfaces;

namespace InvoiceToolBackend.Services
{
    public class TimeZoneProvider(IHttpContextAccessor httpContextAccessor) : ITimeZoneProvider
    {
        public string? GetTimeZoneId()
        {
            var timeZoneId = httpContextAccessor.HttpContext?.Request.Headers["Time-Zone"].ToString();

            return string.IsNullOrWhiteSpace(timeZoneId) ? null : timeZoneId;
        }
    }
}
