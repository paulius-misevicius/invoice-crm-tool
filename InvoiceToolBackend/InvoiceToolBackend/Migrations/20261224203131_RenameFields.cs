using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace InvoiceToolBackend.Migrations;

/// <inheritdoc />
public partial class _20261224203131_RenameFields : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Invoices_InvoiceSeries_SeriesId",
            table: "Invoices");

        migrationBuilder.RenameColumn(
            name: "SeriesName",
            table: "InvoiceSeries",
            newName: "Name");

        migrationBuilder.RenameIndex(
            name: "IX_InvoiceSeries_SellerId_SeriesName",
            table: "InvoiceSeries",
            newName: "IX_InvoiceSeries_SellerId_Name");

        migrationBuilder.RenameColumn(
            name: "SeriesId",
            table: "Invoices",
            newName: "InvoiceSeriesId");

        migrationBuilder.RenameIndex(
            name: "IX_Invoices_SeriesId",
            table: "Invoices",
            newName: "IX_Invoices_InvoiceSeriesId");

        migrationBuilder.AddForeignKey(
            name: "FK_Invoices_InvoiceSeries_InvoiceSeriesId",
            table: "Invoices",
            column: "InvoiceSeriesId",
            principalTable: "InvoiceSeries",
            principalColumn: "Id");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Invoices_InvoiceSeries_InvoiceSeriesId",
            table: "Invoices");

        migrationBuilder.RenameColumn(
            name: "Name",
            table: "InvoiceSeries",
            newName: "SeriesName");

        migrationBuilder.RenameIndex(
            name: "IX_InvoiceSeries_SellerId_Name",
            table: "InvoiceSeries",
            newName: "IX_InvoiceSeries_SellerId_SeriesName");

        migrationBuilder.RenameColumn(
            name: "InvoiceSeriesId",
            table: "Invoices",
            newName: "SeriesId");

        migrationBuilder.RenameIndex(
            name: "IX_Invoices_InvoiceSeriesId",
            table: "Invoices",
            newName: "IX_Invoices_SeriesId");

        migrationBuilder.AddForeignKey(
            name: "FK_Invoices_InvoiceSeries_SeriesId",
            table: "Invoices",
            column: "SeriesId",
            principalTable: "InvoiceSeries",
            principalColumn: "Id");
    }
}
