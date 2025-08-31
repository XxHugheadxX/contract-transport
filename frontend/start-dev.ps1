# Script para iniciar el servidor de desarrollo
# Ejecutar con: .\start-dev.ps1

Write-Host "Iniciando servidor de desarrollo..." -ForegroundColor Green

# Verificar si node_modules existe
if (-not (Test-Path "node_modules")) {
    Write-Host "Instalando dependencias..." -ForegroundColor Yellow
    node install.js
}

# Iniciar servidor de desarrollo
Write-Host "Iniciando Vite..." -ForegroundColor Green
node node_modules/vite/bin/vite.js

Write-Host "Servidor detenido." -ForegroundColor Red
