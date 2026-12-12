FROM node:22-alpine AS frontend-build
WORKDIR /src/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS backend-build
WORKDIR /src
COPY backend/SalesforceConsulting.Api.csproj backend/
RUN dotnet restore backend/SalesforceConsulting.Api.csproj
COPY backend/ backend/
RUN dotnet publish backend/SalesforceConsulting.Api.csproj -c Release -o /app/publish --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
ENV ASPNETCORE_ENVIRONMENT=Production
COPY --from=backend-build /app/publish ./
COPY --from=frontend-build /src/frontend/dist ./wwwroot
EXPOSE 10000
ENTRYPOINT ["sh", "-c", "dotnet SalesforceConsulting.Api.dll --urls http://0.0.0.0:${PORT:-10000}"]
