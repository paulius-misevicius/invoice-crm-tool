using System.ComponentModel.DataAnnotations;
using InvoiceToolBackend.Dtos.Queries;
using InvoiceToolBackend.Dtos.Requests;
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

        [HttpGet("{invoiceId:int}", Name = nameof(GetInvoiceAsync))]
        [ProducesResponseType(typeof(InvoiceResponse), StatusCodes.Status200OK)]
        public async Task<ActionResult<InvoiceResponse>> GetInvoiceAsync(
            [Range(1, int.MaxValue)] int invoiceId)
        {
            var result = await invoicesService.GetInvoiceAsync(invoiceId);

            return Ok(result);
        }

        [HttpPost("preview")]
        [ProducesResponseType(typeof(byte[]), StatusCodes.Status200OK)]
        public ActionResult<byte[]> GetInvoicePreview([FromBody] InvoiceDocumentRequest request)
        {
            var result = invoicesService.GetInvoicePreview(request);

            return File(result, "application/pdf");
        }

        [HttpGet("{invoiceId:int}/download")]
        [ProducesResponseType(typeof(byte[]), StatusCodes.Status200OK)]
        public async Task<ActionResult<byte[]>> DownloadInvoiceAsync(
            [Range(1, int.MaxValue)] int invoiceId)
        {
            var result = await invoicesService.DownloadInvoiceAsync(invoiceId);

            return File(result, "application/pdf", "invoice.pdf");
        }

        [HttpPost("download")]
        [ProducesResponseType(typeof(byte[]), StatusCodes.Status200OK)]
        public async Task<ActionResult<byte[]>> DownloadInvoiceArchiveAsync(
            [FromBody] List<int> invoiceIds)
        {
            var result = await invoicesService.DownloadInvoiceArchiveAsync(invoiceIds);

            return File(result, "application/zip", "invoices.zip");
        }

        [HttpPut("{invoiceId:int}")]
        [ProducesResponseType(typeof(InvoiceResponse), StatusCodes.Status200OK)]
        public async Task<ActionResult<InvoiceResponse>> UpdateInvoiceAsync(
            [Range(1, int.MaxValue)] int invoiceId,
            [FromBody] InvoiceUpdateRequest request)
        {
            var result = await invoicesService.UpdateInvoiceAsync(invoiceId, request);

            return Ok(result);
        }

        [HttpGet("seller/{sellerId:int}/new")]
        [ProducesResponseType(typeof(InvoiceDefaultResponse), StatusCodes.Status200OK)]
        public async Task<ActionResult<InvoiceDefaultResponse>> GetDefaultSellerInvoiceAsync(
            [Range(1, int.MaxValue)] int sellerId)
        {
            var result = await invoicesService.GetDefaultSellerInvoiceAsync(sellerId);

            return Ok(result);
        }

        [HttpPost]
        [ProducesResponseType(typeof(InvoiceResponse), StatusCodes.Status201Created)]
        public async Task<ActionResult<InvoiceResponse>> CreateInvoiceAsync(
            [FromBody] InvoiceCreateRequest request)
        {
            var invoice = await invoicesService.CreateInvoiceAsync(request);

            return CreatedAtRoute(nameof(GetInvoiceAsync), new { invoiceId = invoice.Id }, invoice);
        }
    }
}
