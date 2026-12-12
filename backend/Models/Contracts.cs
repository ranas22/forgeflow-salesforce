using System.ComponentModel.DataAnnotations;
using ForgeFlow.Api.Models;

namespace ForgeFlow.Api.Contracts;

public sealed class LoginRequest
{
    [Required, EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(8)]
    public string Password { get; set; } = string.Empty;
}

public sealed class LoginResponse
{
    public string Token { get; init; } = string.Empty;
    public DateTime ExpiresAt { get; init; }
}

public sealed class CreateLeadRequest
{
    [Required, StringLength(120, MinimumLength = 2)]
    public string FullName { get; set; } = string.Empty;

    [Required, EmailAddress, StringLength(180)]
    public string Email { get; set; } = string.Empty;

    [Required, StringLength(160)]
    public string Company { get; set; } = string.Empty;

    [StringLength(120)]
    public string RoleTitle { get; set; } = string.Empty;

    [Required, StringLength(160)]
    public string ServiceNeeded { get; set; } = string.Empty;

    [StringLength(80)]
    public string BudgetRange { get; set; } = string.Empty;

    [StringLength(80)]
    public string Timeline { get; set; } = string.Empty;

    [Required, StringLength(4000, MinimumLength = 20)]
    public string Message { get; set; } = string.Empty;

    public string? Website { get; set; }
}

public sealed class UpdateLeadStatusRequest
{
    [Required]
    public LeadStatus Status { get; set; }
}

public sealed class ReplyRequest
{
    [Required, StringLength(240)]
    public string Subject { get; set; } = string.Empty;

    [Required, StringLength(10000, MinimumLength = 2)]
    public string Body { get; set; } = string.Empty;
}

public sealed record LeadReplyResponse(
    int Id,
    int LeadId,
    string Subject,
    string Body,
    DateTime SentAt,
    DeliveryStatus DeliveryStatus);

public sealed record LeadResponse(
    int Id,
    string FullName,
    string Email,
    string Company,
    string RoleTitle,
    string ServiceNeeded,
    string BudgetRange,
    string Timeline,
    string Message,
    LeadStatus Status,
    DateTime CreatedAt,
    DateTime UpdatedAt,
    IReadOnlyCollection<LeadReplyResponse>? Replies = null);
