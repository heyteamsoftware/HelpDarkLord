# Copia a assets/raw las imágenes de Gemini recién descargadas, en orden de descarga.
# Uso: powershell -File tools\traer.ps1 nombre1 nombre2 ...
param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Nombres)

$raiz = Split-Path -Parent $PSScriptRoot
$raw = Join-Path $raiz "assets\raw"
$lista = Join-Path $raw "_importadas.txt"
New-Item -ItemType Directory -Force $raw | Out-Null
$hechas = @()
if (Test-Path $lista) { $hechas = @(Get-Content $lista) }

$nuevas = @(Get-ChildItem "$env:USERPROFILE\Downloads" -File -Filter "Gemini_Generated_Image_*" |
  Where-Object { $hechas -notcontains $_.Name } | Sort-Object LastWriteTime)

if ($nuevas.Count -ne $Nombres.Count) {
  Write-Output "AVISO: hay $($nuevas.Count) descargas nuevas y $($Nombres.Count) nombres. No copio nada."
  $nuevas | ForEach-Object { Write-Output "  $($_.Name)  $($_.LastWriteTime.ToString('HH:mm:ss'))  $($_.Length)" }
  exit 1
}
for ($i = 0; $i -lt $nuevas.Count; $i++) {
  $destino = Join-Path $raw ($Nombres[$i] + $nuevas[$i].Extension)
  Copy-Item $nuevas[$i].FullName $destino -Force
  Add-Content -Path $lista -Value $nuevas[$i].Name -Encoding utf8
  Write-Output "$($Nombres[$i])  <-  $($nuevas[$i].Name)  ($($nuevas[$i].Length) bytes)"
}
