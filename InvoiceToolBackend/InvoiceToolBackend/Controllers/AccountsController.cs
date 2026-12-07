using InvoiceToolBackend.Dtos.Requests;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/accounts")]
    [ProducesResponseType(typeof(IdentityResult), StatusCodes.Status400BadRequest)]
    public class AccountsController(IAccountsService accountsService) : ControllerBase
    {
        [HttpPost("register")]
        [ProducesResponseType(StatusCodes.Status201Created)]
        public async Task<IActionResult> RegisterAsync([FromBody] RegisterRequest request)
        {
            var result = await accountsService.RegisterAsync(request);

            if (!result.Succeeded) return BadRequest(result);

            return Created();
        }
    }
}
