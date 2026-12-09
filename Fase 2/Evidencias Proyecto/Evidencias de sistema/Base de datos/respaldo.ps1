# Respaldo de la base de PRODUCCION (RNF-DIS-03): copia los datos a un archivo y lo comprueba
# restaurandolo en una base de prueba local, que se borra al terminar. Produccion solo se lee.
# La DIRECT_URL de produccion se pide oculta (o se toma de lo copiado), vive solo mientras corre
# el script y no se guarda en ningun archivo. El respaldo queda en Documentos\Respaldos MicroLogist,
# fuera del repositorio, porque tiene datos de produccion.
# Cuando: antes de aplicar cada migracion en produccion, una vez por semana y antes de la defensa.
# (Este archivo va sin tildes para que Windows PowerShell lo lea bien.)

# Los avisos que npx escribe en stderr ("npm notice ...") no son errores: se revisa el codigo de salida.
$ErrorActionPreference = "Continue"
$aqui = $PSScriptRoot
Set-Location (Resolve-Path (Join-Path $aqui "..\Aplicaci*n")).Path

$carpeta = Join-Path ([Environment]::GetFolderPath("MyDocuments")) "Respaldos MicroLogist"
New-Item -ItemType Directory -Force -Path $carpeta | Out-Null

Write-Host ""
Write-Host "Copia la DIRECT_URL de PRODUCCION (puerto 5432) y aprieta Enter aqui sin pegar nada:"
Write-Host "la tomo del portapapeles. Tambien puedes pegarla con clic derecho."
$segura = Read-Host "DIRECT_URL" -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($segura)
$url = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr).Trim()
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
$delPortapapeles = $false
if ($url -eq "") { $url = ((Get-Clipboard -Raw) -as [string]); if ($url) { $url = $url.Trim() } else { $url = "" }; $delPortapapeles = $true }
$url = ($url -replace '^\s*DIRECT_URL\s*=\s*', '').Trim().Trim('"').Trim("'")

if ($url -notmatch '^postgres(ql)?://') { Write-Host "ERROR: eso no parece una direccion de base de datos ($($url.Length) caracteres). No se hizo nada."; exit 1 }
if ($url -notmatch ':5432/') { Write-Host "ERROR: falta el puerto 5432. Es la DIRECT_URL, no la DATABASE_URL. No se hizo nada."; exit 1 }
$lineaDev = Get-Content .env -ErrorAction SilentlyContinue | Where-Object { $_ -match '^\s*DIRECT_URL\s*=' } | Select-Object -First 1
if ($lineaDev) {
  $dev = ($lineaDev -replace '^\s*DIRECT_URL\s*=\s*', '').Trim().Trim('"').Trim("'")
  if ($dev -eq $url) { Write-Host "ERROR: esa es la de DESARROLLO (la del .env). Copia la de micrologist-prod. No se hizo nada."; exit 1 }
}

try {
  Write-Host ""
  Write-Host "Preparando una base de prueba vacia en este computador..."
  npx prisma dev rm respaldo 2>&1 | Out-Null
  npx prisma dev --name respaldo --detach 2>&1 | Out-Null
  $lista = (npx prisma dev ls 2>&1 | Out-String)
  if ($lista -notmatch 'postgres://postgres:postgres@localhost:(\d+)') { throw "No se pudo levantar la base de prueba" }
  $destino = "postgres://postgres:postgres@localhost:$($Matches[1])/template1?sslmode=disable"

  # Las migraciones van SOLO a la base de prueba.
  $env:DIRECT_URL = "$destino&connection_limit=1"
  npx prisma migrate deploy 2>&1 | Where-Object { "$_" -match "migrations|applied|Error" } | ForEach-Object { "$_" }
  if ($LASTEXITCODE -ne 0) { throw "Fallaron las migraciones en la base de prueba" }
  Remove-Item Env:DIRECT_URL

  $fecha = Get-Date -Format "yyyy-MM-dd"
  $archivo = Join-Path $carpeta "respaldo-produccion-$fecha.json"
  $env:ORIGEN_URL = $url
  $env:DESTINO_URL = $destino
  $url = $null
  Write-Host ""
  # node escribe en UTF-8: sin esto, las tildes salen como simbolos raros en la consola de Windows.
  $encodingAnterior = [Console]::OutputEncoding
  [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
  node (Join-Path $aqui "respaldo.mjs") $archivo 2>&1 | ForEach-Object { "$_" }
  if ($LASTEXITCODE -ne 0) { throw "La comparacion encontro diferencias o hubo un error" }
  Write-Host ""
  Write-Host "LISTO. El respaldo quedo en: $archivo"
  Write-Host "Tiene datos de produccion: no lo subas al repositorio ni lo compartas."
}
catch {
  Write-Host ""
  Write-Host "ERROR: $($_.Exception.Message). Copia lo que salio arriba (sin contrasenas) para revisarlo."
}
finally {
  if ($encodingAnterior) { [Console]::OutputEncoding = $encodingAnterior }
  Remove-Item Env:ORIGEN_URL, Env:DESTINO_URL, Env:DIRECT_URL -ErrorAction SilentlyContinue
  if ($delPortapapeles) { try { Set-Clipboard -Value " " } catch {} }
  npx prisma dev stop respaldo 2>&1 | Out-Null
  npx prisma dev rm respaldo 2>&1 | Out-Null
}
