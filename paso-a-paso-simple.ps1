# Script paso a paso muy simple para configurar Soroban + Freighter
Write-Host "=== CONFIGURACIÓN PASO A PASO - MUY SIMPLE ===" -ForegroundColor Cyan

Write-Host ""
Write-Host "🎯 OBJETIVO: Configurar todo para probar tu contrato de transporte" -ForegroundColor Yellow

Write-Host ""
Write-Host "=== PASO 1: VERIFICAR SOROBAN ===" -ForegroundColor Green

try {
    $version = soroban --version
    Write-Host "✅ Soroban está funcionando: $version" -ForegroundColor Green
} catch {
    Write-Host "❌ PROBLEMA: Soroban no funciona" -ForegroundColor Red
    Write-Host "SOLUCIÓN: Ejecuta .\install-soroban.ps1 y reinicia la terminal" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "=== PASO 2: CONFIGURAR FREIGHTER ===" -ForegroundColor Green

Write-Host "📱 En tu navegador:" -ForegroundColor White
Write-Host "1. Ve a: https://www.freighter.app" -ForegroundColor White
Write-Host "2. Instala Freighter" -ForegroundColor White
Write-Host "3. Cambia a TESTNET" -ForegroundColor White
Write-Host "4. Ve a Settings > Developer > Connect to Soroban CLI" -ForegroundColor White
Write-Host "5. Copia la clave secreta que aparece" -ForegroundColor White

Write-Host ""
Write-Host "💻 En esta terminal:" -ForegroundColor White
Write-Host "Ejecuta este comando (reemplaza TU_CLAVE con la clave que copiaste):" -ForegroundColor Yellow
Write-Host ""
Write-Host "soroban keys add freighter --secret-key 'TU_CLAVE_AQUI'" -ForegroundColor Green
Write-Host ""

# Pausa para que el usuario configure Freighter
$continuar = Read-Host "¿Ya configuraste Freighter? (escribe 'si' para continuar)"

if ($continuar -ne "si") {
    Write-Host "Configura Freighter primero y luego ejecuta este script de nuevo" -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "=== PASO 3: VERIFICAR CONFIGURACIÓN ===" -ForegroundColor Green

try {
    $identities = soroban keys list
    if ($identities -like "*freighter*") {
        Write-Host "✅ Freighter configurado correctamente" -ForegroundColor Green
    } else {
        Write-Host "❌ Freighter no está configurado" -ForegroundColor Red
        Write-Host "Ejecuta: soroban keys add freighter --secret-key 'TU_CLAVE'" -ForegroundColor Yellow
        exit 1
    }
} catch {
    Write-Host "❌ Error al verificar identidades" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=== PASO 4: OBTENER FONDOS DE TESTNET ===" -ForegroundColor Green

Write-Host "💰 Para obtener fondos:" -ForegroundColor White
Write-Host "1. Copia tu dirección de Freighter" -ForegroundColor White
Write-Host "2. Ve a: https://laboratory.stellar.org/#account-creator?network=testnet" -ForegroundColor White
Write-Host "3. Pega tu dirección y haz clic en 'Create Account'" -ForegroundColor White
Write-Host "4. Confirma en Freighter" -ForegroundColor White

Write-Host ""
Write-Host "=== PASO 5: PROBAR TU CONTRATO ===" -ForegroundColor Green

Write-Host "🧪 Para probar tu contrato:" -ForegroundColor White
Write-Host "1. Necesitas el ID del contrato desplegado" -ForegroundColor White
Write-Host "2. O despliega uno nuevo" -ForegroundColor White

Write-Host ""
Write-Host "=== COMANDOS DE PRUEBA ===" -ForegroundColor Cyan

Write-Host "🔍 Consultas (no requieren fondos):" -ForegroundColor Yellow
Write-Host "soroban contract invoke --id ID_CONTRATO --source freighter --network testnet -- get-reward-config" -ForegroundColor White

Write-Host ""
Write-Host "💰 Transacciones (requieren fondos):" -ForegroundColor Yellow
Write-Host "soroban contract invoke --id ID_CONTRATO --source freighter --network testnet -- registrar-chofer --chofer-id 'TU_ID' --wallet-chofer TU_DIRECCION" -ForegroundColor White

Write-Host ""
Write-Host "🎉 ¡LISTO! Ahora puedes probar tu contrato" -ForegroundColor Green
Write-Host ""
Write-Host "❓ ¿Necesitas ayuda con algún paso específico?" -ForegroundColor Yellow
Write-Host "Dime exactamente qué error ves y te ayudo a solucionarlo." -ForegroundColor White
