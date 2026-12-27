using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/seller-items")]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status500InternalServerError)]
    public class SellerItemsController(ISellerItemsService sellerItemsService) : ControllerBase
    {
        [HttpGet("seller/{sellerId:int}")]
        [ProducesResponseType(typeof(List<SellerItemResponse>), StatusCodes.Status200OK)]
        public async Task<ActionResult<List<SellerItemResponse>>> GetAllForSellerAsync(
            [Range(1, int.MaxValue)] int sellerId)
        {
            var result = await sellerItemsService.GetAllForSellerAsync(sellerId);

            return Ok(result);
        }
        [HttpGet("seller/{sellerId:int}/default")]
        [ProducesResponseType(typeof(SellerItemResponse), StatusCodes.Status200OK)]
        public async Task<ActionResult<List<SellerItemResponse>>> GetSellerDefaultAsync(
            [Range(1, int.MaxValue)] int sellerId)
        {
            var result = await sellerItemsService.GetSellerDefaultAsync(sellerId);

            return Ok(result);
        }
    }
}
