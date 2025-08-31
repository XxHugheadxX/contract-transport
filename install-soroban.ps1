# Script para instalar Soroban CLI en Windows
Write-Host "Instalando Soroban CLI..." -ForegroundColor Green

# Crear directorio para Soroban
$sorobanDir = "$env:USERPROFILE\.soroban"
if (!(Test-Path $sorobanDir)) {
    New-Item -ItemType Directory -Path $sorobanDir -Force
}

# Descargar la versión más reciente de Soroban para Windows
$latestRelease = Invoke-RestMethod -Uri "https://api.github.com/repos/stellar/soroban-tools/releases/latest"
$windowsAsset = $latestRelease.assets | Where-Object { $_.name -like "*windows*" } | Select-Object -First 1

if ($windowsAsset) {
    $downloadUrl = $windowsAsset.browser_download_url
    $outputPath = "$sorobanDir\soroban.zip"
    
    Write-Host "Descargando Soroban desde: $downloadUrl" -ForegroundColor Yellow
    Invoke-WebRequest -Uri $downloadUrl -OutFile $outputPath
    
    # Extraer el archivo
    Write-Host "Extrayendo archivos..." -ForegroundColor Yellow
    Expand-Archive -Path $outputPath -DestinationPath $sorobanDir -Force
    
    # Agregar al PATH
    $currentPath = [Environment]::GetEnvironmentVariable("PATH", "User")
    if ($currentPath -notlike "*$sorobanDir*") {
        [Environment]::SetEnvironmentVariable("PATH", "$currentPath;$sorobanDir", "User")
        Write-Host "Soroban agregado al PATH. Reinicia tu terminal para usar el comando 'soroban'" -ForegroundColor Green
    }
    
    # Limpiar archivo zip
    Remove-Item $outputPath -Force
    
    Write-Host "Instalación completada! Reinicia tu terminal y ejecuta 'soroban --version'" -ForegroundColor Green
} else {
    Write-Host "No se pudo encontrar la versión de Windows de Soroban" -ForegroundColor Red
}

