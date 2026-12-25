using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace InvoiceToolBackend.Migrations;

/// <inheritdoc />
public partial class _20261224202403_AddOrRenameInvoiceFields : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_SellerInvoiceSeries_Sellers_SellerId",
            table: "SellerInvoiceSeries");

        migrationBuilder.DropIndex(
            name: "IX_Invoices_SellerId_InvoiceSeries_InvoiceNumber",
            table: "Invoices");

        migrationBuilder.DropPrimaryKey(
            name: "PK_SellerInvoiceSeries",
            table: "SellerInvoiceSeries");

        migrationBuilder.RenameTable(
            name: "SellerInvoiceSeries",
            newName: "InvoiceSeries");

        migrationBuilder.RenameColumn(
            name: "InvoiceSeries",
            table: "Invoices",
            newName: "SeriesName");

        migrationBuilder.RenameColumn(
            name: "Series",
            table: "InvoiceSeries",
            newName: "SeriesName");

        migrationBuilder.RenameIndex(
            name: "IX_SellerInvoiceSeries_SellerId_Series",
            table: "InvoiceSeries",
            newName: "IX_InvoiceSeries_SellerId_SeriesName");

        migrationBuilder.AddColumn<int>(
            name: "SeriesId",
            table: "Invoices",
            type: "int",
            nullable: false,
            defaultValue: 0);

        migrationBuilder.AddPrimaryKey(
            name: "PK_InvoiceSeries",
            table: "InvoiceSeries",
            column: "Id");

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 1,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 2,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 3,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 4,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 5,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 6,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 7,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 8,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 9,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 10,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 11,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 12,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 13,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 14,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 15,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 16,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 17,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 18,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 19,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 20,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 21,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 22,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 23,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 24,
            column: "SeriesId",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 25,
            column: "SeriesId",
            value: 1);

        migrationBuilder.CreateIndex(
            name: "IX_Invoices_SellerId",
            table: "Invoices",
            column: "SellerId");

        migrationBuilder.CreateIndex(
            name: "IX_Invoices_SeriesId",
            table: "Invoices",
            column: "SeriesId");

        migrationBuilder.AddForeignKey(
            name: "FK_Invoices_InvoiceSeries_SeriesId",
            table: "Invoices",
            column: "SeriesId",
            principalTable: "InvoiceSeries",
            principalColumn: "Id");

        migrationBuilder.AddForeignKey(
            name: "FK_InvoiceSeries_Sellers_SellerId",
            table: "InvoiceSeries",
            column: "SellerId",
            principalTable: "Sellers",
            principalColumn: "Id",
            onDelete: ReferentialAction.Cascade);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_Invoices_InvoiceSeries_SeriesId",
            table: "Invoices");

        migrationBuilder.DropForeignKey(
            name: "FK_InvoiceSeries_Sellers_SellerId",
            table: "InvoiceSeries");

        migrationBuilder.DropIndex(
            name: "IX_Invoices_SellerId",
            table: "Invoices");

        migrationBuilder.DropIndex(
            name: "IX_Invoices_SeriesId",
            table: "Invoices");

        migrationBuilder.DropPrimaryKey(
            name: "PK_InvoiceSeries",
            table: "InvoiceSeries");

        migrationBuilder.DropColumn(
            name: "SeriesId",
            table: "Invoices");

        migrationBuilder.RenameTable(
            name: "InvoiceSeries",
            newName: "SellerInvoiceSeries");

        migrationBuilder.RenameColumn(
            name: "SeriesName",
            table: "Invoices",
            newName: "InvoiceSeries");

        migrationBuilder.RenameColumn(
            name: "SeriesName",
            table: "SellerInvoiceSeries",
            newName: "Series");

        migrationBuilder.RenameIndex(
            name: "IX_InvoiceSeries_SellerId_SeriesName",
            table: "SellerInvoiceSeries",
            newName: "IX_SellerInvoiceSeries_SellerId_Series");

        migrationBuilder.AddPrimaryKey(
            name: "PK_SellerInvoiceSeries",
            table: "SellerInvoiceSeries",
            column: "Id");

        migrationBuilder.CreateIndex(
            name: "IX_Invoices_SellerId_InvoiceSeries_InvoiceNumber",
            table: "Invoices",
            columns: new[] { "SellerId", "InvoiceSeries", "InvoiceNumber" },
            unique: true);

        migrationBuilder.AddForeignKey(
            name: "FK_SellerInvoiceSeries_Sellers_SellerId",
            table: "SellerInvoiceSeries",
            column: "SellerId",
            principalTable: "Sellers",
            principalColumn: "Id",
            onDelete: ReferentialAction.Cascade);
    }
}
