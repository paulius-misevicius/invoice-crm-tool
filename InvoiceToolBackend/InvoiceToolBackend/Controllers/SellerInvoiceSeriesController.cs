using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/seller-invoice-series")]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status500InternalServerError)]
    public class SellerInvoiceSeriesController(ISellerInvoiceSeriesService sellerInvoiceSeriesService) : ControllerBase
    {
        [HttpGet("seller/{sellerId:int}")]
        public async Task<ActionResult<List<SellerInvoiceSeriesResponse>>> GetAllForSellerAsync([Range(1, int.MaxValue)] int sellerId)
        {
            var result = await sellerInvoiceSeriesService.GetAllForSellerAsync(sellerId);

            return Ok(result);
        }
    }
}
