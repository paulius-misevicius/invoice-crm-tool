using InvoiceToolBackend.Dtos.Requests;
using Microsoft.AspNetCore.Identity;

namespace InvoiceToolBackend.Services.Interfaces
{
    public interface IAccountsService
    {
        Task<IdentityResult> RegisterAsync(RegisterRequest request);
    }
}
