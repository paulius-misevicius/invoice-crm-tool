using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace InvoiceToolBackend.Migrations;

/// <inheritdoc />
public partial class _20261225174619_RemoveSeriesIdFromInvoiceTable : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Invoices_InvoiceSeries_InvoiceSeriesId",
            table: "Invoices");

        migrationBuilder.DropIndex(
            name: "IX_Invoices_InvoiceSeriesId",
            table: "Invoices");

        migrationBuilder.DropIndex(
            name: "IX_Invoices_SellerId",
            table: "Invoices");

        migrationBuilder.DropColumn(
            name: "InvoiceSeriesId",
            table: "Invoices");

        migrationBuilder.CreateIndex(
            name: "IX_Invoices_SellerId_SeriesName_InvoiceNumber",
            table: "Invoices",
            columns: new[] { "SellerId", "SeriesName", "InvoiceNumber" },
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Invoices_SellerId_SeriesName_InvoiceNumber",
            table: "Invoices");

        migrationBuilder.AddColumn<int>(
            name: "InvoiceSeriesId",
            table: "Invoices",
            type: "int",
            nullable: false,
            defaultValue: 0);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 1,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 2,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 3,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 4,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 5,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 6,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 7,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 8,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 9,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 10,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 11,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 12,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 13,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 14,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 15,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 16,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 17,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 18,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 19,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 20,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 21,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 22,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 23,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 24,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 25,
            column: "InvoiceSeriesId",
            value: 1);

        migrationBuilder.CreateIndex(
            name: "IX_Invoices_InvoiceSeriesId",
            table: "Invoices",
            column: "InvoiceSeriesId");

        migrationBuilder.CreateIndex(
            name: "IX_Invoices_SellerId",
            table: "Invoices",
            column: "SellerId");

        migrationBuilder.AddForeignKey(
            name: "FK_Invoices_InvoiceSeries_InvoiceSeriesId",
            table: "Invoices",
            column: "InvoiceSeriesId",
            principalTable: "InvoiceSeries",
            principalColumn: "Id");
    }
}
