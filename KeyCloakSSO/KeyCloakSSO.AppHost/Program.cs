
var builder = DistributedApplication.CreateBuilder(args);

IResourceBuilder<KeycloakResource> keycloak = builder.AddKeycloak("keycloak", 8080)
    .WithDataVolume();


var saUser = builder.AddParameter("sqlserver-user", secret: true);
var saPassword = builder.AddParameter("sqlserver-password", secret: true);
var sqlServer = builder.AddSqlServer("sqlserver")
    .WithHealthCheck();
sqlServer.AddDatabase("keycloak1");

builder.AddProject<Projects.KeyCloakSSO>("keycloaksso")
    .WithReference(keycloak)
    .WithReference(sqlServer);

await builder.Build().RunAsync();
