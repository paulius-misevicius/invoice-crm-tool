using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace InvoiceToolBackend.Migrations;

/// <inheritdoc />
public partial class _20261224192056_RenameInvoiceSeriesTable : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.RenameColumn(
            name: "InvoiceSeries",
            table: "SellerInvoiceSeries",
            newName: "Series");

        migrationBuilder.RenameIndex(
            name: "IX_SellerInvoiceSeries_SellerId_InvoiceSeries",
            table: "SellerInvoiceSeries",
            newName: "IX_SellerInvoiceSeries_SellerId_Series");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.RenameColumn(
            name: "Series",
            table: "SellerInvoiceSeries",
            newName: "InvoiceSeries");

        migrationBuilder.RenameIndex(
            name: "IX_SellerInvoiceSeries_SellerId_Series",
            table: "SellerInvoiceSeries",
            newName: "IX_SellerInvoiceSeries_SellerId_InvoiceSeries");
    }
}
