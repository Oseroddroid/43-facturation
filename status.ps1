# status.ps1 — Test rapide de l'API du projet 43.
$ErreurActionPreference = 'Continue'
try {
    $sante = Invoke-RestMethod -Uri 'http://127.0.0.1:6043/api/sante' -TimeoutSec 5
    $liste = Invoke-RestMethod -Uri 'http://127.0.0.1:6043/api/items' -TimeoutSec 5
    Write-Host ("API OK — {0} — langue {1} — {2} éléments" -f $sante.projet, $sante.langue, $liste.count) -ForegroundColor Green
} catch {
    Write-Host "API arrêtée : lance d'abord .\start.ps1" -ForegroundColor Red
}
