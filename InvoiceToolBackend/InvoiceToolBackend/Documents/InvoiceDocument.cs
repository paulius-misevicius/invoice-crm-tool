using InvoiceToolBackend.Dtos.Requests;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace InvoiceToolBackend.Documents
{
    public class InvoiceDocument(InvoiceDocumentRequest invoice) : IDocument
    {
        public DocumentMetadata GetMetadata() => DocumentMetadata.Default;
        public void Compose(IDocumentContainer container)
        {
            container.Page(page =>
            {
                page.Size(PageSizes.A4);
                page.MarginHorizontal(60);
                page.MarginVertical(80);
                page.DefaultTextStyle(style =>
                    style.FontFamily("Times New Roman")
                    .FontSize(10)
                    .LineHeight(1.2f));

                page.Header().Column(c =>
                {
                    c.Item()
                        .Text("Sąskaita-faktūra")
                        .FontSize(16)
                        .Bold()
                        .AlignCenter()
                        .LineHeight(1.4f);
                    c.Item()
                        .Text($"Serija {invoice.SeriesName} Nr. {invoice.InvoiceNumber}")
                        .Bold()
                        .AlignCenter()
                        .LineHeight(1.4f);
                    c.Item()
                        .Text(invoice.IssuedOn.ToString("yyyy-MM-dd"))
                        .Bold()
                        .AlignCenter()
                        .LineHeight(1.4f);
                });

                page.Content().PaddingTop(60).Column(c =>
                {
                    c.Item().Row(r =>
                    {
                        r.RelativeItem().Column(c =>
                        {
                            c.Item().PaddingBottom(12).Text("Pardavėjas:").FontSize(12).Bold();
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.SellerName).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(pavadinimas)").FontSize(8).AlignCenter();
                            });
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.SellerAddress).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(adresas)").FontSize(8).AlignCenter();
                            });
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.SellerRegistrationNumber).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(individualios veiklos pažymos kodas)").FontSize(8).AlignCenter();
                            });
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.SellerVATNumber).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(PVM mokėtojo kodas)").FontSize(8).AlignCenter();
                            });
                        });
                        r.Spacing(180);
                        r.RelativeItem().Column(c =>
                        {
                            c.Item().PaddingBottom(12).Text("Pirkėjas:").FontSize(12).Bold();
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.CustomerName).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(vardas pavardė)").FontSize(8).AlignCenter();
                            });
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.CustomerAddress).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(adresas)").FontSize(8).AlignCenter();
                            });
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.CustomerRegistrationNumber).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(pirkėjo kodas)").FontSize(8).AlignCenter();
                            });
                            c.Item().PaddingBottom(4).Column(c =>
                            {
                                c.Item().Text(invoice.CustomerVATNumber).AlignCenter();
                                c.Item().PaddingVertical(1).LineHorizontal(1);
                                c.Item().Text("(PVM mokėtojo kodas)").FontSize(8).AlignCenter();
                            });
                        });
                    });

                    c.Spacing(60);

                    c.Item().Table(t =>
                    {
                        t.ColumnsDefinition(columns =>
                        {
                            columns.ConstantColumn(32);
                            columns.RelativeColumn();
                            columns.ConstantColumn(80);
                            columns.ConstantColumn(112);
                        });

                        t.Header(header =>
                        {
                            header.Cell().Element(CellStyle).Padding(8).Text("Eil. Nr.").AlignCenter();
                            header.Cell().Element(CellStyle).Padding(8).Text("Pavadinimas").AlignCenter();
                            header.Cell().Element(CellStyle).Padding(8).Text("Kiekis").AlignCenter();
                            header.Cell().Element(CellStyle).Padding(8).Text("Suma Eur (su PVM)").AlignCenter();
                        });

                        foreach (var item in invoice.InvoiceItems)
                        {
                            t.Cell().Element(CellStyle).Padding(6).Text(item.LineNumber.ToString()).AlignCenter();
                            t.Cell().Element(CellStyle).Padding(6).Text(item.Name).AlignLeft();
                            t.Cell().Element(CellStyle).Padding(6).Text(item.Quantity.ToString()).AlignCenter();
                            t.Cell().Element(CellStyle).Padding(6).Text(item.Price.ToString()).AlignCenter();
                        }

                        static IContainer CellStyle(IContainer container)
                            => container.Border(1).AlignMiddle();
                    });
                });
            });
        }
    }
}
