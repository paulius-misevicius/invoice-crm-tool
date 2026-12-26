using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/invoice-series")]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status500InternalServerError)]
    public class InvoiceSeriesController(IInvoiceSeriesService invoiceSeriesService) : ControllerBase
    {
        [HttpGet("seller/{sellerId:int}")]
        [ProducesResponseType(typeof(List<InvoiceSeriesResponse>), StatusCodes.Status200OK)]
        public async Task<ActionResult<List<InvoiceSeriesResponse>>> GetAllForSellerAsync([Range(1, int.MaxValue)] int sellerId)
        {
            var result = await invoiceSeriesService.GetAllForSellerAsync(sellerId);

            return Ok(result);
        }
    }
}
