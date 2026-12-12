# ForgeFlow Salesforce consulting portfolio

A production-shaped React + ASP.NET Core application for a senior Salesforce developer: a public portfolio and lead capture flow backed by a protected admin inbox with reply history.

## Structure

- `frontend/` — React, TypeScript, Vite, Tailwind CSS, Lucide, React Router, Axios
- `backend/` — .NET 8 Web API, EF Core, SQL Server, JWT auth, SMTP email, Swagger

## Run locally

### 1. Start SQL Server

The development configuration uses LocalDB:

```text
(localdb)\\MSSQLLocalDB / ForgeFlow
```

If you use a different SQL Server instance, copy `backend/appsettings.example.json` to `backend/appsettings.Development.json` and set `ConnectionStrings:DefaultConnection`.

### 2. Configure the API

From `backend/`, set secure values through user-secrets (recommended):

```powershell
dotnet user-secrets init
dotnet user-secrets set "Admin:Email" "admin@yourcompany.com"
dotnet user-secrets set "Admin:Password" "a-long-unique-password"
dotnet user-secrets set "Jwt:Key" "a-random-64-character-signing-secret"
dotnet user-secrets set "Smtp:Host" "smtp.example.com"
dotnet user-secrets set "Smtp:Username" "smtp-user"
dotnet user-secrets set "Smtp:Password" "smtp-password"
dotnet user-secrets set "Smtp:FromEmail" "hello@yourcompany.com"
dotnet user-secrets set "Smtp:AlertRecipient" "you@yourcompany.com"
dotnet run --launch-profile http
```

The API runs at `http://localhost:5025`. Swagger is available at `/swagger` in Development.

### 3. Start the frontend

From `frontend/`:

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

The site runs at `http://localhost:5173`. The admin login is at `/admin/login` and uses the credentials configured for the API.

## API surface

- `POST /api/auth/login` — issue an admin JWT
- `POST /api/leads` — public lead capture with honeypot support
- `GET /api/leads?search=&status=` — authenticated inbox query
- `GET /api/leads/{id}` — authenticated lead detail + reply history
- `PATCH /api/leads/{id}/status` — authenticated pipeline update
- `POST /api/leads/{id}/reply` — authenticated SMTP reply + delivery log
- `GET /health` — service health check

## Production checklist

- Use a managed SQL Server connection string and run the generated EF migration from `backend/Migrations/`.
- Replace the development JWT key and admin password with secret-manager values.
- Configure an authenticated SMTP relay or replace `SmtpEmailService` with a provider adapter (SendGrid, Resend, etc.).
- Set `Cors:Origins` to the deployed frontend origin only.
- Add rate limiting and a bot challenge provider if the public form is exposed to high traffic.

## Deploy to Render

The root `Dockerfile` packages the React build inside the ASP.NET Core container so the app and API share one origin. `render.yaml` provisions a Render Web Service plus Render Postgres. Render's managed database is PostgreSQL, so the Render path uses `Database:Provider=Postgres` with EF `EnsureCreated`; the local path remains SQL Server with generated migrations.

1. Push this repository to GitHub or GitLab.
2. In Render, choose **New → Blueprint**, connect the repository, and select `render.yaml`.
3. Enter the prompted `Admin__Email`, `Admin__Password`, and SMTP values. Keep SMTP values empty if email delivery is not ready yet.
4. Deploy the Blueprint. The live URL will serve both the portfolio and `/api` endpoints.
