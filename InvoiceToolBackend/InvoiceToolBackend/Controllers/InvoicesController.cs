using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Queries;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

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
            [FromQuery] PaginationQuery paginationQuery,
            [FromQuery] SortQuery sortQuery,
            [FromQuery] FilterQuery filterQuery)
        {
            var result = await invoicesService.GetAllForSellerAsync(sellerId, paginationQuery, sortQuery, filterQuery);

            return Ok(result);
        }

        [HttpGet("{invoiceId:int}")]
        [ProducesResponseType(typeof(PaginatedResponse<InvoiceResponse>), StatusCodes.Status200OK)]
        public async Task<ActionResult<InvoiceResponse>> GetInvoiceAsync(
            [Range(1, int.MaxValue)] int invoiceId)
        {
            var result = await invoicesService.GetInvoiceAsync(invoiceId);

            return Ok(result);
        }
    }
}
