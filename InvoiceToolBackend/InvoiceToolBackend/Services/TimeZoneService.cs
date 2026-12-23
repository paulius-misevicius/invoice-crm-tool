using InvoiceToolBackend.Services.Interfaces;

namespace InvoiceToolBackend.Services
{
    public class TimeZoneService(IHttpContextAccessor httpContextAccessor) : ITimeZoneService
    {
        public string? GetTimeZoneId()
        {
            var timeZoneId = httpContextAccessor.HttpContext?.Request.Headers["Time-Zone"].ToString();

            return string.IsNullOrWhiteSpace(timeZoneId) ? null : timeZoneId;
        }
    }
}
