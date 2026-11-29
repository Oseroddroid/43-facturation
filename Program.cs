// Projet 43 - Facturation : API minimale en C# avec ASP.NET Core 8.
// Les fichiers .csproj et Program.cs suffisent : pas de solution Visual Studio.
using System.Text.Json;

var port = Environment.GetEnvironmentVariable("PORT") ?? "6043";
var chemin = Path.Combine(AppContext.BaseDirectory, "data", "items.json");
Directory.CreateDirectory(Path.GetDirectoryName(chemin)!);

// Charger : lit le fichier JSON ou crée une facture de démonstration.
List<Facture> Charger()
{
    if (!File.Exists(chemin))
    {
        var depart = new List<Facture>
        {
            new Facture { Id = 1, Client = "Client démo", Montant = 120.50m, Date = DateTime.Today.ToString("yyyy-MM-dd") }
        };
        Sauvegarder(depart);
        return depart;
    }
    var texte = File.ReadAllText(chemin);
    return JsonSerializer.Deserialize<List<Facture>>(texte) ?? new List<Facture>();
}

// Sauvegarder : réécrit toute la liste avec une indentation lisible.
void Sauvegarder(List<Facture> factures)
{
    var options = new JsonSerializerOptions { WriteIndented = true };
    File.WriteAllText(chemin, JsonSerializer.Serialize(factures, options));
}

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("http://127.0.0.1:" + port);
var app = builder.Build();

// Middleware CORS minimal, appliqué à toutes les routes.
app.Use(async (contexte, suivant) =>
{
    contexte.Response.Headers.Append("Access-Control-Allow-Origin", "*");
    contexte.Response.Headers.Append("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    contexte.Response.Headers.Append("Access-Control-Allow-Headers", "Content-Type");
    if (contexte.Request.Method == "OPTIONS")
    {
        contexte.Response.StatusCode = 204;
        return;
    }
    await suivant();
});

app.MapGet("/api/sante", () => Results.Json(new { success = true, projet = "Facturation", langue = "C#" }));

app.MapGet("/api/items", () => Results.Json(Charger()));

app.MapPost("/api/items", async (HttpContext contexte) =>
{
    var facture = await contexte.Request.ReadFromJsonAsync<Facture>();
    if (facture is null)
        return Results.BadRequest(new { erreur = "JSON invalide" });

    var liste = Charger();
    facture.Id = liste.Count == 0 ? 1 : liste.Max(f => f.Id) + 1;
    if (string.IsNullOrEmpty(facture.Date))
        facture.Date = DateTime.Today.ToString("yyyy-MM-dd");
    liste.Add(facture);
    Sauvegarder(liste);
    return Results.Json(facture, statusCode: 201);
});

app.MapDelete("/api/items/{id:int}", (int id) =>
{
    var liste = Charger();
    var retirees = liste.RemoveAll(f => f.Id == id);
    Sauvegarder(liste);
    return retirees > 0 ? Results.Ok(new { supprime = id }) : Results.NotFound();
});

Console.WriteLine("API C# : http://127.0.0.1:" + port + "/api/sante");
app.Run();

// Modèle de données : une facture.
public class Facture
{
    public int Id { get; set; }
    public string Client { get; set; } = "";
    public decimal Montant { get; set; }
    public string Date { get; set; } = "";
}
