using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace InvoiceToolBackend.Migrations;

/// <inheritdoc />
public partial class _20261206163407_AddSeedData : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.InsertData(
            table: "Sellers",
            columns: new[] { "Id", "Address", "IsActive", "Name", "RegistrationNumber", "UserId", "VATNumber" },
            values: new object[] { 1, "Vilniaus g. 10, Vilnius, LT-01119", true, "Baltic Software Solutions", "305123456", "76b15cef-9ab7-4163-82fd-edaa6b1e38c1", "LT100012345678" });

        migrationBuilder.InsertData(
            table: "Customers",
            columns: new[] { "Id", "Address", "ContactName", "ContactPlatform", "CreatedOn", "IsActive", "Name", "RegistrationNumber", "SellerId", "VATNumber" },
            values: new object[,]
            {
                { 1, "Konstitucijos pr. 21, Vilnius", "Jonas Petrauskas", 0, new DateTimeOffset(new DateTime(2026, 1, 10, 10, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), true, "UAB Tech Solutions", "302987654", 1, "LT100098765432" },
                { 2, "Laisvės al. 50, Kaunas", "Aistė Kazlauskienė", 1, new DateTimeOffset(new DateTime(2026, 2, 15, 10, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), true, "UAB Green Energy", "304567891", 1, "LT100045678912" },
                { 3, "Pilies g. 5, Klaipėda", "Mantas Jankauskas", 2, new DateTimeOffset(new DateTime(2026, 3, 5, 10, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), true, "MB Creative Studio", "306123789", 1, "" }
            });

        migrationBuilder.InsertData(
            table: "SellerInvoiceSeries",
            columns: new[] { "Id", "InvoiceSeries", "IsDefault", "SellerId" },
            values: new object[] { 1, "LT", true, 1 });

        migrationBuilder.InsertData(
            table: "SellerItems",
            columns: new[] { "Id", "IsDefault", "Name", "Price", "SellerId" },
            values: new object[,]
            {
                { 1, true, "Software development", 65.00m, 1 },
                { 2, false, "Technical consultation", 50.00m, 1 },
                { 3, false, "Website maintenance", 35.00m, 1 }
            });

        migrationBuilder.InsertData(
            table: "CustomerEvents",
            columns: new[] { "Id", "CustomerId", "Date", "Description" },
            values: new object[,]
            {
                { 1, 1, new DateTimeOffset(new DateTime(2026, 1, 10, 10, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Customer created" },
                { 2, 1, new DateTimeOffset(new DateTime(2026, 2, 1, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "First invoice issued" },
                { 3, 2, new DateTimeOffset(new DateTime(2026, 2, 15, 10, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Customer created" }
            });

        migrationBuilder.InsertData(
            table: "Invoices",
            columns: new[] { "Id", "CustomerAddress", "CustomerId", "CustomerName", "CustomerRegistrationNumber", "CustomerVATNumber", "InvoiceNumber", "InvoiceSeries", "IsActive", "IssuedOn", "SellerAddress", "SellerId", "SellerName", "SellerRegistrationNumber", "SellerVATNumber", "UpdatedOn" },
            values: new object[,]
            {
                { 1, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 1, "LT", true, new DateTimeOffset(new DateTime(2026, 1, 15, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 1, 15, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 2, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 2, "LT", true, new DateTimeOffset(new DateTime(2026, 1, 29, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 1, 29, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 3, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 3, "LT", true, new DateTimeOffset(new DateTime(2026, 2, 12, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 2, 12, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 4, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 4, "LT", true, new DateTimeOffset(new DateTime(2026, 2, 26, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 2, 26, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 5, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 5, "LT", true, new DateTimeOffset(new DateTime(2026, 3, 12, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 3, 12, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 6, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 6, "LT", true, new DateTimeOffset(new DateTime(2026, 3, 26, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 3, 26, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 7, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 7, "LT", true, new DateTimeOffset(new DateTime(2026, 4, 9, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 4, 9, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 8, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 8, "LT", true, new DateTimeOffset(new DateTime(2026, 4, 23, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 4, 23, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 9, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 9, "LT", true, new DateTimeOffset(new DateTime(2026, 5, 7, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 5, 7, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 10, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 10, "LT", true, new DateTimeOffset(new DateTime(2026, 5, 21, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 5, 21, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 11, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 11, "LT", true, new DateTimeOffset(new DateTime(2026, 6, 4, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 6, 4, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 12, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 12, "LT", true, new DateTimeOffset(new DateTime(2026, 6, 18, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 6, 18, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 13, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 13, "LT", true, new DateTimeOffset(new DateTime(2026, 7, 2, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 7, 2, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 14, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 14, "LT", true, new DateTimeOffset(new DateTime(2026, 7, 16, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 7, 16, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 15, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 15, "LT", true, new DateTimeOffset(new DateTime(2026, 7, 30, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 7, 30, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 16, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 16, "LT", true, new DateTimeOffset(new DateTime(2026, 8, 13, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 8, 13, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 17, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 17, "LT", true, new DateTimeOffset(new DateTime(2026, 8, 27, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 8, 27, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 18, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 18, "LT", true, new DateTimeOffset(new DateTime(2026, 9, 10, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 9, 10, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 19, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 19, "LT", true, new DateTimeOffset(new DateTime(2026, 9, 24, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 9, 24, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 20, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 20, "LT", true, new DateTimeOffset(new DateTime(2026, 10, 8, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 10, 8, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 21, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 21, "LT", true, new DateTimeOffset(new DateTime(2026, 10, 22, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 10, 22, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 22, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 22, "LT", true, new DateTimeOffset(new DateTime(2026, 11, 5, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 11, 5, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 23, "Laisvės al. 50, Kaunas", 2, "UAB Green Energy", "304567891", "LT100045678912", 23, "LT", true, new DateTimeOffset(new DateTime(2026, 11, 19, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 11, 19, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 24, "Pilies g. 5, Klaipėda", 3, "MB Creative Studio", "306123789", "", 24, "LT", true, new DateTimeOffset(new DateTime(2026, 12, 3, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 12, 3, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) },
                { 25, "Konstitucijos pr. 21, Vilnius", 1, "UAB Tech Solutions", "302987654", "LT100098765432", 25, "LT", true, new DateTimeOffset(new DateTime(2026, 12, 6, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)), "Vilniaus g. 10, Vilnius, LT-01119", 1, "Baltic Software Solutions", "305123456", "LT100012345678", new DateTimeOffset(new DateTime(2026, 12, 6, 9, 0, 0, 0, DateTimeKind.Unspecified), new TimeSpan(0, 0, 0, 0, 0)) }
            });

        migrationBuilder.InsertData(
            table: "InvoiceItems",
            columns: new[] { "Id", "InvoiceId", "LineNumber", "Name", "Price", "Quantity" },
            values: new object[,]
            {
                { 1, 1, 1, "Software development", 65.00m, 10 },
                { 2, 1, 2, "Technical consultation", 50.00m, 2 },
                { 3, 2, 1, "Website maintenance", 35.00m, 20 },
                { 4, 2, 2, "Technical consultation", 50.00m, 5 },
                { 5, 3, 1, "Software development", 65.00m, 8 },
                { 6, 3, 2, "Website maintenance", 35.00m, 3 },
                { 7, 4, 1, "Software development", 65.00m, 12 },
                { 8, 4, 2, "Technical consultation", 50.00m, 4 },
                { 9, 5, 1, "Website maintenance", 35.00m, 15 },
                { 10, 5, 2, "Software development", 65.00m, 6 },
                { 11, 6, 1, "Technical consultation", 50.00m, 5 },
                { 12, 6, 2, "Website maintenance", 35.00m, 10 },
                { 13, 7, 1, "Software development", 65.00m, 18 },
                { 14, 7, 2, "Technical consultation", 50.00m, 2 },
                { 15, 8, 1, "Website maintenance", 35.00m, 7 },
                { 16, 8, 2, "Software development", 65.00m, 9 },
                { 17, 9, 1, "Technical consultation", 50.00m, 4 },
                { 18, 9, 2, "Website maintenance", 35.00m, 12 },
                { 19, 10, 1, "Software development", 65.00m, 14 },
                { 20, 10, 2, "Technical consultation", 50.00m, 3 },
                { 21, 11, 1, "Website maintenance", 35.00m, 11 },
                { 22, 11, 2, "Software development", 65.00m, 5 },
                { 23, 12, 1, "Technical consultation", 50.00m, 6 },
                { 24, 12, 2, "Website maintenance", 35.00m, 8 },
                { 25, 13, 1, "Software development", 65.00m, 20 },
                { 26, 13, 2, "Technical consultation", 50.00m, 1 },
                { 27, 14, 1, "Website maintenance", 35.00m, 9 },
                { 28, 14, 2, "Software development", 65.00m, 7 },
                { 29, 15, 1, "Technical consultation", 50.00m, 3 },
                { 30, 15, 2, "Website maintenance", 35.00m, 15 },
                { 31, 16, 1, "Software development", 65.00m, 16 },
                { 32, 16, 2, "Technical consultation", 50.00m, 4 },
                { 33, 17, 1, "Website maintenance", 35.00m, 13 },
                { 34, 17, 2, "Software development", 65.00m, 6 },
                { 35, 18, 1, "Technical consultation", 50.00m, 8 },
                { 36, 18, 2, "Website maintenance", 35.00m, 10 },
                { 37, 19, 1, "Software development", 65.00m, 22 },
                { 38, 19, 2, "Technical consultation", 50.00m, 2 },
                { 39, 20, 1, "Website maintenance", 35.00m, 12 },
                { 40, 20, 2, "Software development", 65.00m, 5 },
                { 41, 21, 1, "Technical consultation", 50.00m, 5 },
                { 42, 21, 2, "Website maintenance", 35.00m, 14 },
                { 43, 22, 1, "Software development", 65.00m, 17 },
                { 44, 22, 2, "Technical consultation", 50.00m, 3 },
                { 45, 23, 1, "Website maintenance", 35.00m, 10 },
                { 46, 23, 2, "Software development", 65.00m, 8 },
                { 47, 24, 1, "Technical consultation", 50.00m, 7 },
                { 48, 24, 2, "Website maintenance", 35.00m, 12 },
                { 49, 25, 1, "Software development", 65.00m, 25 },
                { 50, 25, 2, "Technical consultation", 50.00m, 4 }
            });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DeleteData(
            table: "CustomerEvents",
            keyColumn: "Id",
            keyValue: 1);

        migrationBuilder.DeleteData(
            table: "CustomerEvents",
            keyColumn: "Id",
            keyValue: 2);

        migrationBuilder.DeleteData(
            table: "CustomerEvents",
            keyColumn: "Id",
            keyValue: 3);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 1);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 2);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 3);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 4);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 5);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 6);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 7);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 8);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 9);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 10);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 11);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 12);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 13);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 14);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 15);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 16);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 17);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 18);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 19);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 20);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 21);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 22);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 23);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 24);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 25);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 26);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 27);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 28);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 29);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 30);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 31);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 32);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 33);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 34);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 35);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 36);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 37);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 38);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 39);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 40);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 41);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 42);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 43);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 44);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 45);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 46);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 47);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 48);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 49);

        migrationBuilder.DeleteData(
            table: "InvoiceItems",
            keyColumn: "Id",
            keyValue: 50);

        migrationBuilder.DeleteData(
            table: "SellerInvoiceSeries",
            keyColumn: "Id",
            keyValue: 1);

        migrationBuilder.DeleteData(
            table: "SellerItems",
            keyColumn: "Id",
            keyValue: 1);

        migrationBuilder.DeleteData(
            table: "SellerItems",
            keyColumn: "Id",
            keyValue: 2);

        migrationBuilder.DeleteData(
            table: "SellerItems",
            keyColumn: "Id",
            keyValue: 3);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 1);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 2);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 3);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 4);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 5);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 6);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 7);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 8);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 9);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 10);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 11);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 12);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 13);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 14);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 15);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 16);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 17);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 18);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 19);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 20);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 21);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 22);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 23);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 24);

        migrationBuilder.DeleteData(
            table: "Invoices",
            keyColumn: "Id",
            keyValue: 25);

        migrationBuilder.DeleteData(
            table: "Customers",
            keyColumn: "Id",
            keyValue: 1);

        migrationBuilder.DeleteData(
            table: "Customers",
            keyColumn: "Id",
            keyValue: 2);

        migrationBuilder.DeleteData(
            table: "Customers",
            keyColumn: "Id",
            keyValue: 3);

        migrationBuilder.DeleteData(
            table: "Sellers",
            keyColumn: "Id",
            keyValue: 1);
    }
}
