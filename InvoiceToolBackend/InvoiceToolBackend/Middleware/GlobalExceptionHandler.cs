using InvoiceToolBackend.Exceptions;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Middleware
{
    public class GlobalExceptionHandler(
        IProblemDetailsService problemDetailsService,
        ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
    {
        public async ValueTask<bool> TryHandleAsync(
            HttpContext httpContext, 
            Exception exception, 
            CancellationToken cancellationToken)
        {
            logger.LogError(
                exception,
                "Unhandled exception occurred while processing {Method} {Path}",
                httpContext.Request.Method,
                httpContext.Request.Path
            );

            var response = exception is BaseException apiException
                ? new
                {
                    apiException.StatusCode,
                    apiException.Title,
                    apiException.Detail
                }
                : new
                {
                    StatusCode = StatusCodes.Status500InternalServerError,
                    Title = "Internal server error.",
                    Detail = "An unexpected error occurred."
                };

            httpContext.Response.StatusCode = response.StatusCode;

            var activity = httpContext.Features.Get<IHttpActivityFeature>()?.Activity;

            return await problemDetailsService.TryWriteAsync(new ProblemDetailsContext
            {
                HttpContext = httpContext,
                Exception = exception,
                ProblemDetails = new ProblemDetails
                {
                    Type = "about:blank",
                    Status = response.StatusCode,
                    Title = response.Title,
                    Detail = response.Detail,
                    Instance = $"{httpContext.Request.Method} {httpContext.Request.Path}",
                    Extensions = new Dictionary<string, object?>
                    {
                        { "requestId", httpContext.TraceIdentifier },
                        { "traceId", activity?.Id }
                    }
                }
            });
        }
    }
}
