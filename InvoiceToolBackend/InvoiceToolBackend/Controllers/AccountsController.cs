using InvoiceToolBackend.Dtos.Requests;
using InvoiceToolBackend.Services;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/accounts")]
    public class AccountsController(IAccountsService accountsService) : ControllerBase
    {
        [HttpPost("register")]
        public async Task<IActionResult> RegisterAsync([FromBody] RegisterRequest request)
        {
            var result = await accountsService.RegisterAsync(request);

            if (!result.Succeeded) return BadRequest(result);

            return Created();
        }
    }
}
