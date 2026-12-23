using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("/api/sellers")]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status500InternalServerError)]
    public class SellersController(ISellersService sellersService) : ControllerBase
    {
        [HttpGet("{sellerId:int}")]
        [ProducesResponseType(typeof(SellerResponse), StatusCodes.Status200OK)]
        public async Task<ActionResult<SellerResponse>> GetSellerAsync(
            [Range(1, int.MaxValue)] int sellerId)
        {
            var result = await sellersService.GetSellerAsync(sellerId);

            return Ok(result);
        }
    }
}
