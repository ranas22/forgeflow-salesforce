using ForgeFlow.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using ForgeFlow.Api.Services;

namespace ForgeFlow.Api.Data;

public static class DbInitializer
{
    public static async Task InitializeAsync(IServiceProvider services, ILogger logger, CancellationToken cancellationToken = default)
    {
        await using var scope = services.CreateAsyncScope();
        var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        var databaseOptions = scope.ServiceProvider.GetRequiredService<IOptions<DatabaseOptions>>().Value;
        if (string.Equals(databaseOptions.Provider, "Postgres", StringComparison.OrdinalIgnoreCase))
        {
            await context.Database.EnsureCreatedAsync(cancellationToken);
        }
        else
        {
            await context.Database.MigrateAsync(cancellationToken);
        }
        if (await context.Leads.AnyAsync(cancellationToken)) return;

        var now = DateTime.UtcNow;
        context.Leads.AddRange(
            new Lead
            {
                FullName = "Maya Chen",
                Email = "maya@northstarhealth.example",
                Company = "Northstar Health",
                RoleTitle = "VP, Customer Operations",
                ServiceNeeded = "Service Cloud build",
                BudgetRange = "$25k–$50k",
                Timeline = "1–3 months",
                Message = "We are growing the support team and need a cleaner way to route complex cases, keep ownership clear, and give agents the context they need without more tabs.",
                Status = LeadStatus.New,
                CreatedAt = now.AddDays(-1),
                UpdatedAt = now.AddDays(-1)
            },
            new Lead
            {
                FullName = "Elliot Park",
                Email = "elliot@atlascommerce.example",
                Company = "Atlas Commerce",
                RoleTitle = "Revenue Systems Lead",
                ServiceNeeded = "Salesforce architecture & audit",
                BudgetRange = "$10k–$25k",
                Timeline = "Next 30 days",
                Message = "Our opportunity process has grown organically. We want an honest audit, a more consistent sales path, and reporting that the leadership team can trust.",
                Status = LeadStatus.Contacted,
                CreatedAt = now.AddDays(-4),
                UpdatedAt = now.AddDays(-2),
                Replies = new List<LeadReply>
                {
                    new()
                    {
                        Subject = "A quick discovery call about your Salesforce project",
                        Body = "Thanks for reaching out — I would love to understand the goals behind this project and where the current system is getting in the way.",
                        SentAt = now.AddDays(-2),
                        DeliveryStatus = DeliveryStatus.Sent
                    }
                }
            },
            new Lead
            {
                FullName = "Priya Shah",
                Email = "priya@relaylogistics.example",
                Company = "Relay Logistics",
                RoleTitle = "Director of Business Systems",
                ServiceNeeded = "REST / SOAP integration",
                BudgetRange = "$50k+",
                Timeline = "3–6 months",
                Message = "We need shipment events to reach Salesforce reliably, with retries and enough visibility that operations can understand what happened when an update fails.",
                Status = LeadStatus.ProposalSent,
                CreatedAt = now.AddDays(-10),
                UpdatedAt = now.AddDays(-5)
            },
            new Lead
            {
                FullName = "Jon Bell",
                Email = "jon@meridianlabs.example",
                Company = "Meridian Labs",
                RoleTitle = "Head of Commercial",
                ServiceNeeded = "Apex & LWC development",
                BudgetRange = "$10k–$25k",
                Timeline = "Exploring — no fixed date",
                Message = "Our specialists spend too much time hunting for context across record pages. We are exploring a focused workspace that makes the next action obvious.",
                Status = LeadStatus.ClosedWon,
                CreatedAt = now.AddDays(-18),
                UpdatedAt = now.AddDays(-11)
            });

        await context.SaveChangesAsync(cancellationToken);
        logger.LogInformation("Seeded ForgeFlow sample leads.");
    }
}
