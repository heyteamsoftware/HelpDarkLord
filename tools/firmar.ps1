# Firma el paquete de Google Play. La primera vez crea la clave de subida (te pide una contraseña que SOLO conoces tú;
# apúntala: sin ella no se pueden subir versiones nuevas sin pedir a Google que cambie la clave).
# Uso, después de «bash tools/tienda.sh»:   tools\firmar.ps1
$ErrorActionPreference = "Stop"
$raiz = Split-Path $PSScriptRoot -Parent
$jdk = "C:\Java\jdk-17.0.12+7\bin"
$carpeta = Join-Path $env:USERPROFILE ".claves"                  # fuera del repositorio: la clave nunca va a GitHub
$clave = Join-Path $carpeta "senoroscuro-subida.jks"
$entrada = Join-Path $raiz "app\apks\SenorOscuro_tienda_sin_firmar.aab"
$salida = Join-Path $raiz "app\apks\SenorOscuro_tienda.aab"
if (-not (Test-Path $entrada)) { throw "Falta ${entrada}: primero «bash tools/tienda.sh»" }
if (-not (Test-Path $clave)) {
    New-Item -ItemType Directory -Force $carpeta | Out-Null
    Write-Host "Creo tu clave de subida. Elige una contraseña (6 caracteres o más) y escríbela cuando la pida."
    & "$jdk\keytool.exe" -genkeypair -keystore $clave -alias subida -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=HeySoftware, C=ES"
    if ($LASTEXITCODE -ne 0) { throw "No se ha creado la clave" }
}
& "$jdk\jarsigner.exe" -sigalg SHA256withRSA -digestalg SHA-256 -signedjar $salida $entrada subida -keystore $clave
if ($LASTEXITCODE -ne 0) { throw "No se ha firmado (¿contraseña equivocada?)" }
Write-Host "Listo: $salida"
$copia = Join-Path ([Environment]::GetFolderPath("Desktop")) "Señor Oscuro - COPIA DE SEGURIDAD"
if (Test-Path -LiteralPath $copia) {
    Copy-Item -LiteralPath $clave -Destination (Join-Path $copia "1_claves") -Force
    Copy-Item -LiteralPath $salida -Destination (Join-Path $copia "3_instalables") -Force
    Write-Host "He dejado la clave y el paquete firmado en la COPIA DE SEGURIDAD del escritorio."
}
Write-Host "Guarda la contraseña en tu gestor y copia esa carpeta a un USB o a una nube privada."
