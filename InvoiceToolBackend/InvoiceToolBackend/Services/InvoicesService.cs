using System.IO.Compression;
using InvoiceToolBackend.Documents;
using InvoiceToolBackend.Dtos.Queries;
using InvoiceToolBackend.Dtos.Requests;
using InvoiceToolBackend.Dtos.Responses;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Exceptions;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services.Interfaces;
using Mapster;
using QuestPDF.Fluent;

namespace InvoiceToolBackend.Services
{
    public class InvoicesService(
        IInvoicesRepository invoicesRepository, 
        ISellersRepository sellersRepository, 
        IInvoiceItemsRepository invoiceItemsRepository,
        ISellerItemsRepository sellerItemsRepository,
        IInvoiceSeriesRepository invoiceSeriesRepository,
        ICustomersRepository customersRepository,
        IGeneralRepository generalRepository)
        : IInvoicesService
    {
        public async Task<byte[]> DownloadInvoiceArchiveAsync(List<int> invoiceIds)
        {
            using var memoryStream = new MemoryStream();

            using (var archive = new ZipArchive(
                memoryStream,
                ZipArchiveMode.Create,
                leaveOpen: true))
            {
                foreach (var invoiceId in invoiceIds)
                {
                    var invoice = await invoicesRepository.GetInvoiceAsync(invoiceId)
                        ?? throw new NotFoundException($"Invoice with ID {invoiceId} was not found.");

                    var document = new InvoiceDocument(invoice.Adapt<InvoiceDocumentRequest>());

                    var pdfBytes = document.GeneratePdf();

                    var entry = archive.CreateEntry(
                        $"invoice-{invoice.SeriesName}-{invoice.InvoiceNumber}.pdf",
                        CompressionLevel.Fastest);

                    using var entryStream = entry.Open();

                    entryStream.Write(pdfBytes);
                }
            }

            return memoryStream.ToArray();
        }
        public async Task<PaginatedResponse<InvoiceResponse>> GetAllForSellerAsync(
            int sellerId, PaginationQuery paginationQuery, SortQuery sortQuery, FilterQuery filterQuery)
        {
            if (await sellersRepository.FindSellerAsync(sellerId) is null)
            {
                throw new NotFoundException($"Seller with ID {sellerId} was not found.");
            }

            var (invoices, total) = await invoicesRepository.GetAllForSellerAsync(
                sellerId, paginationQuery, sortQuery, filterQuery);

            return new PaginatedResponse<InvoiceResponse>(
                invoices.Adapt<List<InvoiceResponse>>(), total, paginationQuery.Page, paginationQuery.Limit);
        }
        public async Task<InvoiceResponse> GetInvoiceAsync(int invoiceId)
        {
            var invoice = await invoicesRepository.GetInvoiceAsync(invoiceId)
                ?? throw new NotFoundException($"Invoice with ID {invoiceId} was not found.");

            return invoice.Adapt<InvoiceResponse>();
        }
        public byte[] GetInvoicePreview(InvoiceDocumentRequest request)
        {
            var document = new InvoiceDocument(request);

            return document.GeneratePdf();
        }
        public async Task<byte[]> DownloadInvoiceAsync(int invoiceId)
        {
            var invoice = await invoicesRepository.GetInvoiceAsync(invoiceId)
                ?? throw new NotFoundException($"Invoice with ID {invoiceId} was not found.");

            var document = new InvoiceDocument(invoice.Adapt<InvoiceDocumentRequest>());

            return document.GeneratePdf();
        }
        public async Task<InvoiceResponse> UpdateInvoiceAsync(int invoiceId, InvoiceUpdateRequest request)
        {
            var invoice = await invoicesRepository.GetInvoiceAsync(invoiceId)
                ?? throw new NotFoundException($"Invoice with ID {invoiceId} was not found.");

            var items = request.InvoiceItems.Adapt<List<InvoiceItem>>();

            foreach (var item in items)
            {
                item.InvoiceId = invoiceId;
            }

            invoiceItemsRepository.RemoveAllItems(invoice.InvoiceItems);
            invoiceItemsRepository.AddItems(items);

            invoice.InvoiceItems = items;

            request.Adapt(invoice);

            await generalRepository.SaveChangesAsync();

            return invoice.Adapt<InvoiceResponse>();
        }
        public async Task<InvoiceDefaultResponse> GetDefaultSellerInvoiceAsync(int sellerId)
        {
            var seller = await sellersRepository.FindSellerAsync(sellerId) 
                ?? throw new NotFoundException($"Seller with ID {sellerId} was not found.");

            var defaultItem = await sellerItemsRepository.GetSellerDefaultAsync(sellerId)
                ?? throw new NotFoundException($"Default invoice item for seller with ID {sellerId} was not found.");

            var defaultSeries = await invoiceSeriesRepository.GetSellerDefaultAsync(sellerId)
                ?? throw new NotFoundException($"Default invoice series for seller with ID {sellerId} was not found.");

            var defaultInvoice = new InvoiceDefaultResponse
            {
                SellerId = sellerId,
                SellerName = seller.Name,
                SellerAddress = seller.Address,
                SellerRegistrationNumber = seller.RegistrationNumber,
                SellerVATNumber = seller.VATNumber,
                InvoiceNumber = defaultSeries.NextInvoiceNumber,
                SeriesName = defaultSeries.Name,
                InvoiceAmount = defaultItem.Price,
                InvoiceItems = [defaultItem.Adapt<InvoiceItemResponse>()]
            };

            return defaultInvoice;
        }
        public async Task<InvoiceResponse> CreateInvoiceAsync(InvoiceCreateRequest request)
        {
            if (await customersRepository.FindCustomerAsync(request.CustomerId) is null)
            {
                throw new NotFoundException($"Customer with ID {request.CustomerId} was not found.");
            }
            if (await sellersRepository.FindSellerAsync(request.SellerId) is null)
            {
                throw new NotFoundException($"Seller with ID {request.SellerId} was not found.");
            }

            var invoice = request.Adapt<Invoice>();

            invoice.InvoiceItems = request.InvoiceItems
                .Select(i => i.Adapt<InvoiceItem>())
                .ToList();

            invoicesRepository.AddInvoice(invoice);

            await generalRepository.SaveChangesAsync();

            return invoice.Adapt<InvoiceResponse>();
        }
    }
}
