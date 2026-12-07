using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace InvoiceToolBackend.Controllers
{
    [ApiController]
    [Route("api/invoices")]
    public class InvoicesController(IInvoicesService invoicesService) : ControllerBase
    {
        [HttpGet("seller/{sellerId:int}")]
        public async Task<ActionResult<List<InvoiceResponse>>> GetAllForSellerAsync(int sellerId)
        {
            var result = await invoicesService.GetAllForSellerAsync(sellerId);

            return Ok(result);
        }
    }
}
