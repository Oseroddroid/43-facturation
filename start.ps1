# start.ps1 — Projet 43 : Facturation (C# / .NET 8)
# Script de lancement : il vérifie le runtime puis affiche la commande exacte.
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

# 1) Vérification du runtime (aucune installation automatique).
$cmd = Get-Command 'dotnet' -ErrorAction SilentlyContinue
if (-not $cmd) {
    Write-Host "C# / .NET 8 n'est pas installé sur cette machine." -ForegroundColor Red
    Write-Host "Installation : winget install --id Microsoft.DotNet.SDK.8 --accept-package-agreements --accept-source-agreements" -ForegroundColor Yellow
    exit 1
}

# 2) Réservation du port 6043.
$tcp = New-Object System.Net.Sockets.TcpClient
try { $tcp.Connect('127.0.0.1', 6043); $libre = $true } catch { $libre = $false }
$tcp.Close()
if ($libre) {
    Write-Host "Port 6043 déjà utilisé : arrête l'autre serveur ou change le port." -ForegroundColor Red
    exit 1
}

# 3) Lancement effectif.
Write-Host "Démarrage C# / .NET 8 : http://127.0.0.1:6043/api/sante" -ForegroundColor Cyan
dotnet run
