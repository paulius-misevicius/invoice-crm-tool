using Microsoft.AspNetCore.Http.Features;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Extensions
{
    public static class ControllerExtensions
    {
        public static IMvcBuilder AddCustomValidation(this IMvcBuilder builder)
        {
            return builder.ConfigureApiBehaviorOptions(options =>
            {
                options.InvalidModelStateResponseFactory = context =>
                {
                    var activity = context.HttpContext.Features.Get<IHttpActivityFeature>()?.Activity;

                    var problemDetails = new ValidationProblemDetails(context.ModelState)
                    {
                        Type = "about:blank",
                        Title = "The request is invalid.",
                        Status = StatusCodes.Status400BadRequest,
                        Detail = "One or more validation errors occurred.",
                        Instance = $"{context.HttpContext.Request.Method} {context.HttpContext.Request.Path}",
                        Extensions = new Dictionary<string, object?>
                        {
                            { "requestId", context.HttpContext.TraceIdentifier },
                            { "traceId", activity?.Id }
                        }
                    };

                    return new BadRequestObjectResult(problemDetails);
                };
            });
        }
    }
}
