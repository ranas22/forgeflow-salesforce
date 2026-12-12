using System.Security.Cryptography;
using System.Text;
using ForgeFlow.Api.Contracts;
using ForgeFlow.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

namespace ForgeFlow.Api.Controllers;

[ApiController]
[Route("api/auth")]
public sealed class AuthController(IOptions<AdminOptions> adminOptions, IJwtTokenService tokenService) : ControllerBase
{
    [AllowAnonymous]
    [HttpPost("login")]
    public ActionResult<LoginResponse> Login(LoginRequest request)
    {
        var options = adminOptions.Value;
        var emailMatches = string.Equals(request.Email.Trim(), options.Email.Trim(), StringComparison.OrdinalIgnoreCase);
        var passwordMatches = CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(request.Password), Encoding.UTF8.GetBytes(options.Password));
        if (!emailMatches || !passwordMatches) return Unauthorized(new { message = "Invalid credentials." });

        var result = tokenService.CreateToken(options.Email);
        return Ok(new LoginResponse { Token = result.Token, ExpiresAt = result.ExpiresAt });
    }
}
