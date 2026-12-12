using ForgeFlow.Api.Contracts;
using ForgeFlow.Api.Data;
using ForgeFlow.Api.Models;
using ForgeFlow.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace ForgeFlow.Api.Controllers;

[ApiController]
[Route("api/leads")]
public sealed class LeadsController(AppDbContext db, IEmailService emailService, IOptions<SmtpOptions> smtpOptions, ILogger<LeadsController> logger) : ControllerBase
{
    [AllowAnonymous]
    [HttpPost]
    public async Task<IActionResult> CreateLead(CreateLeadRequest request, CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(request.Website))
        {
            return Ok(new { message = "Thanks — your brief has been received." });
        }

        var lead = new Lead
        {
            FullName = request.FullName.Trim(),
            Email = request.Email.Trim(),
            Company = request.Company.Trim(),
            RoleTitle = request.RoleTitle.Trim(),
            ServiceNeeded = request.ServiceNeeded.Trim(),
            BudgetRange = request.BudgetRange.Trim(),
            Timeline = request.Timeline.Trim(),
            Message = request.Message.Trim(),
            Status = LeadStatus.New,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        db.Leads.Add(lead);
        await db.SaveChangesAsync(cancellationToken);

        var recipient = smtpOptions.Value.AlertRecipient;
        if (!string.IsNullOrWhiteSpace(recipient))
        {
            var alert = await emailService.SendAsync(recipient, $"New ForgeFlow lead from {lead.FullName}", $"{lead.FullName} ({lead.Company}) submitted a new project brief.\n\nService: {lead.ServiceNeeded}\nBudget: {lead.BudgetRange}\nTimeline: {lead.Timeline}\n\n{lead.Message}", cancellationToken);
            if (!alert.Succeeded) logger.LogWarning("Lead alert email was not delivered: {Error}", alert.Error);
        }

        return CreatedAtAction(nameof(GetLead), new { id = lead.Id }, new { message = "Thanks — your brief has been received." });
    }

    [Authorize]
    [HttpGet]
    public async Task<ActionResult<IReadOnlyCollection<LeadResponse>>> GetLeads([FromQuery] string? search, [FromQuery] string? status, CancellationToken cancellationToken)
    {
        var query = db.Leads.AsNoTracking().AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.Trim();
            query = query.Where(lead => lead.FullName.Contains(term) || lead.Email.Contains(term) || lead.Company.Contains(term));
        }
        if (!string.IsNullOrWhiteSpace(status) && Enum.TryParse<LeadStatus>(status, true, out var parsedStatus))
        {
            query = query.Where(lead => lead.Status == parsedStatus);
        }

        var leads = await query.OrderByDescending(lead => lead.CreatedAt).ToListAsync(cancellationToken);
        return Ok(leads.Select(lead => MapLead(lead)).ToList());
    }

    [Authorize]
    [HttpGet("{id:int}")]
    public async Task<ActionResult<LeadResponse>> GetLead(int id, CancellationToken cancellationToken)
    {
        var lead = await db.Leads.AsNoTracking().Include(item => item.Replies).SingleOrDefaultAsync(item => item.Id == id, cancellationToken);
        return lead is null ? NotFound(new { message = "Lead not found." }) : Ok(MapLead(lead, true));
    }

    [Authorize]
    [HttpPatch("{id:int}/status")]
    public async Task<ActionResult<LeadResponse>> UpdateStatus(int id, UpdateLeadStatusRequest request, CancellationToken cancellationToken)
    {
        var lead = await db.Leads.SingleOrDefaultAsync(item => item.Id == id, cancellationToken);
        if (lead is null) return NotFound(new { message = "Lead not found." });
        lead.Status = request.Status;
        lead.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync(cancellationToken);
        return Ok(MapLead(lead));
    }

    [Authorize]
    [HttpPost("{id:int}/reply")]
    public async Task<ActionResult<object>> Reply(int id, ReplyRequest request, CancellationToken cancellationToken)
    {
        var lead = await db.Leads.Include(item => item.Replies).SingleOrDefaultAsync(item => item.Id == id, cancellationToken);
        if (lead is null) return NotFound(new { message = "Lead not found." });

        var result = await emailService.SendAsync(lead.Email, request.Subject.Trim(), request.Body.Trim(), cancellationToken);
        var reply = new LeadReply
        {
            LeadId = lead.Id,
            Subject = request.Subject.Trim(),
            Body = request.Body.Trim(),
            SentAt = DateTime.UtcNow,
            DeliveryStatus = result.Succeeded ? DeliveryStatus.Sent : DeliveryStatus.Failed
        };
        lead.Replies.Add(reply);
        if (result.Succeeded && lead.Status == LeadStatus.New) lead.Status = LeadStatus.Contacted;
        lead.UpdatedAt = DateTime.UtcNow;
        await db.SaveChangesAsync(cancellationToken);

        return Ok(new { lead = MapLead(lead, true), reply = MapReply(reply) });
    }

    private static LeadResponse MapLead(Lead lead, bool includeReplies = false)
    {
        var replies = includeReplies
            ? lead.Replies.OrderBy(reply => reply.SentAt).Select(MapReply).ToList()
            : null;
        return new LeadResponse(lead.Id, lead.FullName, lead.Email, lead.Company, lead.RoleTitle, lead.ServiceNeeded, lead.BudgetRange, lead.Timeline, lead.Message, lead.Status, lead.CreatedAt, lead.UpdatedAt, replies);
    }

    private static LeadReplyResponse MapReply(LeadReply reply) => new(reply.Id, reply.LeadId, reply.Subject, reply.Body, reply.SentAt, reply.DeliveryStatus);
}
