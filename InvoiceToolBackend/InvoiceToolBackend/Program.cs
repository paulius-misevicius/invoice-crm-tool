using InvoiceToolBackend.Data;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Extensions;
using InvoiceToolBackend.Mappers;
using InvoiceToolBackend.Middleware;
using InvoiceToolBackend.Repositories;
using InvoiceToolBackend.Repositories.Interfaces;
using InvoiceToolBackend.Services;
using InvoiceToolBackend.Services.Interfaces;
using Mapster;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using QuestPDF.Drawing;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

QuestPDF.Settings.License = QuestPDF.Infrastructure.LicenseType.Community;

FontManager.RegisterFontFromFile("Fonts/times.ttf");

builder.Services.AddControllers()
    .AddCustomValidation();
builder.Services.AddOpenApi();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy => policy
        .WithOrigins("http://localhost:5173")
        .AllowAnyHeader()
        .AllowAnyMethod());
});

builder.Services.AddHttpContextAccessor();

builder.Services.AddScoped<IAccountsService, AccountsService>();
builder.Services.AddScoped<IInvoicesService, InvoicesService>();
builder.Services.AddScoped<ICustomersService, CustomersService>();
builder.Services.AddScoped<ISellerItemsService, SellerItemsService>();
builder.Services.AddScoped<ISellersService, SellersService>();
builder.Services.AddScoped<IInvoiceSeriesService, InvoiceSeriesService>();
builder.Services.AddScoped<ITimeZoneService, TimeZoneService>();
builder.Services.AddScoped<IInvoicesRepository, InvoicesRepository>();
builder.Services.AddScoped<ICustomersRepository, CustomersRepository>();
builder.Services.AddScoped<ISellersRepository, SellersRepository>();
builder.Services.AddScoped<ISellerItemsRepository, SellerItemsRepository>();
builder.Services.AddScoped<IInvoiceSeriesRepository, InvoiceSeriesRepository>();
builder.Services.AddScoped<IInvoiceItemsRepository, InvoiceItemsRepository>();
builder.Services.AddScoped<IGeneralRepository, GeneralRepository>();

builder.Services.AddDbContext<ApplicationDbContext>(
    options => options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

builder.Services
    .AddIdentityCore<User>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddSignInManager()
    .AddDefaultTokenProviders();

builder.Services
    .AddAuthentication(IdentityConstants.ApplicationScheme)
    .AddIdentityCookies();

builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();

MapsterConfig.Register(TypeAdapterConfig.GlobalSettings);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseCors("Frontend");
app.UseHttpsRedirection();

app.UseExceptionHandler();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
