using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Options;

namespace ForgeFlow.Api.Services;

public sealed record EmailSendResult(bool Succeeded, string? Error = null);

public interface IEmailService
{
    Task<EmailSendResult> SendAsync(string recipient, string subject, string body, CancellationToken cancellationToken = default);
}

public sealed class SmtpEmailService(IOptions<SmtpOptions> options, ILogger<SmtpEmailService> logger) : IEmailService
{
    private readonly SmtpOptions _options = options.Value;

    public async Task<EmailSendResult> SendAsync(string recipient, string subject, string body, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(_options.Host) || string.IsNullOrWhiteSpace(_options.FromEmail))
        {
            const string message = "SMTP is not configured. Set Smtp:Host and Smtp:FromEmail to enable email delivery.";
            logger.LogWarning(message);
            return new EmailSendResult(false, message);
        }

        try
        {
            using var mail = new MailMessage
            {
                From = new MailAddress(_options.FromEmail, _options.FromName),
                Subject = subject,
                Body = body,
                IsBodyHtml = false
            };
            mail.To.Add(new MailAddress(recipient));

            using var client = new SmtpClient(_options.Host, _options.Port)
            {
                EnableSsl = _options.UseSsl,
                DeliveryMethod = SmtpDeliveryMethod.Network
            };
            if (!string.IsNullOrWhiteSpace(_options.Username))
            {
                client.Credentials = new NetworkCredential(_options.Username, _options.Password);
            }
            await client.SendMailAsync(mail, cancellationToken);
            return new EmailSendResult(true);
        }
        catch (Exception exception) when (exception is SmtpException or InvalidOperationException or FormatException)
        {
            logger.LogError(exception, "Email delivery failed for {Recipient}.", recipient);
            return new EmailSendResult(false, exception.Message);
        }
    }
}
