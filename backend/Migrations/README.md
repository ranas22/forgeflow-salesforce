# EF Core migrations

The API runs `Database.MigrateAsync()` at startup and seeds four sample leads when the database is empty. For explicit migration control:

```powershell
dotnet tool install --global dotnet-ef
dotnet ef migrations add InitialCreate --project .\SalesforceConsulting.Api.csproj --output-dir Migrations
dotnet ef database update --project .\SalesforceConsulting.Api.csproj
```

The generated migration files belong in this folder. Keep the connection string and admin credentials in user-secrets or environment variables outside source control.
