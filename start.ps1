# Lance l'API du projet 43 — Gestion de factures.
Write-Host "Démarrage de Gestion de factures sur http://localhost:6043" -ForegroundColor Cyan
Set-Location -LiteralPath $PSScriptRoot
if (-not (Test-Path -LiteralPath "node_modules\express")) {
    Write-Host "Copie des dépendances depuis le projet 01…" -ForegroundColor Yellow
    $src = Join-Path (Split-Path $PSScriptRoot) '01-online-bookstore\backend\node_modules'
    robocopy $src ".\node_modules" /E /NFL /NDL /NJH /NJS /NP | Out-Null
}
Start-Process -FilePath "node" -ArgumentList "server.js" -WorkingDirectory $PSScriptRoot
