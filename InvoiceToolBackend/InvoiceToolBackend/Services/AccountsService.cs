using InvoiceToolBackend.Dtos.Requests;
using InvoiceToolBackend.Entities;
using InvoiceToolBackend.Services.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace InvoiceToolBackend.Services
{
    public class AccountsService(UserManager<User> userManager) : IAccountsService
    {
        public async Task<IdentityResult> RegisterAsync(RegisterRequest request)
        {
            var newUser = new User {
                UserName = request.Email,
                Email = request.Email
            };

            return await userManager.CreateAsync(newUser, request.Password);
        }
    }
}
