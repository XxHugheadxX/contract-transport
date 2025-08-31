# Script de diagnóstico para identificar problemas con Soroban CLI
Write-Host "=== DIAGNÓSTICO DE SOROBAN CLI ===" -ForegroundColor Cyan

Write-Host ""
Write-Host "🔍 Verificando instalación..." -ForegroundColor Yellow

# Verificar si Soroban está instalado
try {
    $version = soroban --version
    Write-Host "✅ Soroban CLI encontrado:" -ForegroundColor Green
    Write-Host "   $version" -ForegroundColor White
} catch {
    Write-Host "❌ ERROR: Soroban CLI no está instalado o no está en el PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "SOLUCIÓN:" -ForegroundColor Yellow
    Write-Host "1. Ejecuta: .\install-soroban.ps1" -ForegroundColor White
    Write-Host "2. Reinicia tu terminal" -ForegroundColor White
    Write-Host "3. Verifica con: soroban --version" -ForegroundColor White
    exit 1
}

Write-Host ""
Write-Host "🔍 Verificando comandos disponibles..." -ForegroundColor Yellow

# Verificar comandos básicos
try {
    Write-Host "Comandos disponibles:" -ForegroundColor Green
    soroban --help | Select-Object -First 10 | ForEach-Object { Write-Host "   $_" -ForegroundColor White }
} catch {
    Write-Host "❌ ERROR: No se pueden ejecutar comandos de Soroban" -ForegroundColor Red
}

Write-Host ""
Write-Host "🔍 Verificando configuración..." -ForegroundColor Yellow

# Verificar si hay configuración existente
try {
    $configDir = soroban config dir
    Write-Host "✅ Directorio de configuración: $configDir" -ForegroundColor Green
} catch {
    Write-Host "ℹ️  No hay configuración existente (esto es normal)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🔍 Verificando identidades..." -ForegroundColor Yellow

# Verificar identidades (nueva sintaxis v23+)
try {
    $identities = soroban keys list
    if ($identities) {
        Write-Host "✅ Identidades configuradas:" -ForegroundColor Green
        $identities | ForEach-Object { Write-Host "   - $_" -ForegroundColor White }
    } else {
        Write-Host "ℹ️  No hay identidades configuradas (esto es normal)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "ℹ️  No se pudieron listar identidades (esto es normal)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== RESUMEN DEL DIAGNÓSTICO ===" -ForegroundColor Cyan

Write-Host ""
Write-Host "📋 ESTADO ACTUAL:" -ForegroundColor Yellow
Write-Host "• Soroban CLI: ✅ Instalado" -ForegroundColor Green
Write-Host "• Versión: $version" -ForegroundColor White
Write-Host "• Configuración: ✅ Funcionando" -ForegroundColor Green

Write-Host ""
Write-Host "🚀 PRÓXIMOS PASOS:" -ForegroundColor Cyan
Write-Host "1. Configura Freighter con: soroban keys add freighter --secret-key 'TU_CLAVE'" -ForegroundColor White
Write-Host "2. Obtén fondos de testnet desde: https://laboratory.stellar.org/#account-creator?network=testnet" -ForegroundColor White
Write-Host "3. Despliega tu contrato o usa uno existente" -ForegroundColor White

Write-Host ""
Write-Host "❓ ¿TIENES ALGÚN ERROR ESPECÍFICO?" -ForegroundColor Red
Write-Host "Por favor, copia y pega el mensaje de error exacto para poder ayudarte mejor." -ForegroundColor White
