using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/invoices")]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status500InternalServerError)]
    public class InvoicesController(IInvoicesService invoicesService) : ControllerBase
    {
        [HttpGet("seller/{sellerId:int}")]
        [ProducesResponseType(typeof(PaginatedResponse<InvoiceResponse>), StatusCodes.Status200OK)]
        public async Task<ActionResult<PaginatedResponse<InvoiceResponse>>> GetAllForSellerAsync(
            [Range(1, int.MaxValue)] int sellerId,
            [FromQuery][Range(1, int.MaxValue)] int page = 1,
            [FromQuery][Range(1, 100)] int limit = 10,
            [FromQuery] string sortBy = "date",
            [FromQuery] string sortOrder = "desc")
        {
            var result = await invoicesService.GetAllForSellerAsync(sellerId, page, limit, sortBy, sortOrder);

            return Ok(result);
        }
    }
}
