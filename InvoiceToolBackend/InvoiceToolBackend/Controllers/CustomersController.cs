using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/customers")]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status500InternalServerError)]
    public class CustomersController(ICustomersService customersService) : ControllerBase
    {
        [HttpGet("seller/{sellerId:int}")]
        [ProducesResponseType(typeof(List<CustomerResponse>), StatusCodes.Status200OK)]
        public async Task<ActionResult<List<CustomerResponse>>> GetAllForSellerAsync(
            [Range(1, int.MaxValue)] int sellerId)
        {
            var result = await customersService.GetAllForSellerAsync(sellerId);

            return Ok(result);
        }

    }
}
