namespace ForgeFlow.Api.Models;

public enum LeadStatus
{
    New,
    Contacted,
    ProposalSent,
    ClosedWon,
    Archived
}

public enum DeliveryStatus
{
    Sent,
    Failed
}

public class Lead
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string RoleTitle { get; set; } = string.Empty;
    public string ServiceNeeded { get; set; } = string.Empty;
    public string BudgetRange { get; set; } = string.Empty;
    public string Timeline { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public LeadStatus Status { get; set; } = LeadStatus.New;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public ICollection<LeadReply> Replies { get; set; } = new List<LeadReply>();
}

public class LeadReply
{
    public int Id { get; set; }
    public int LeadId { get; set; }
    public Lead Lead { get; set; } = null!;
    public string Subject { get; set; } = string.Empty;
    public string Body { get; set; } = string.Empty;
    public DateTime SentAt { get; set; } = DateTime.UtcNow;
    public DeliveryStatus DeliveryStatus { get; set; }
}
