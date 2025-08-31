# Script para verificar el estado de tu wallet en testnet
param(
    [string]$SecretKey = ""
)

Write-Host "=== VERIFICACIÓN DE ESTADO DE WALLET EN TESTNET ===" -ForegroundColor Cyan

# Verificar que Soroban esté instalado
try {
    $sorobanVersion = soroban --version
    Write-Host "Soroban CLI encontrado: $sorobanVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Soroban CLI no está instalado. Ejecuta primero install-soroban.ps1" -ForegroundColor Red
    exit 1
}

# Verificar parámetro
if ([string]::IsNullOrEmpty($SecretKey)) {
    Write-Host "ERROR: Debes proporcionar tu clave secreta" -ForegroundColor Red
    Write-Host "Uso: .\check-wallet-status.ps1 -SecretKey 'S...SECRET_KEY'" -ForegroundColor Yellow
    exit 1
}

# Configurar red de testnet
Write-Host "Configurando red de testnet..." -ForegroundColor Yellow
soroban config network add --global testnet

# Agregar tu wallet como identidad temporal
Write-Host "Configurando tu wallet..." -ForegroundColor Yellow
soroban config identity add --global temp-wallet --secret-key $SecretKey

# Obtener tu dirección
$yourAddress = soroban config identity address temp-wallet
Write-Host "Tu dirección: $yourAddress" -ForegroundColor Green

Write-Host ""
Write-Host "=== VERIFICANDO ESTADO ===" -ForegroundColor Cyan

# Verificar si la cuenta existe
Write-Host "Verificando si la cuenta existe..." -ForegroundColor Yellow
try {
    $accountInfo = soroban account fetch --identity temp-wallet --network testnet
    Write-Host "✅ Cuenta encontrada en testnet" -ForegroundColor Green
} catch {
    Write-Host "❌ Cuenta no encontrada en testnet" -ForegroundColor Red
    Write-Host "   Necesitas crear la cuenta primero" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Para crear la cuenta:" -ForegroundColor Cyan
    Write-Host "1. Ve a: https://laboratory.stellar.org/#account-creator?network=testnet" -ForegroundColor White
    Write-Host "2. Ingresa tu clave pública: $yourAddress" -ForegroundColor White
    Write-Host "3. Haz clic en 'Create Account'" -ForegroundColor White
    Write-Host "4. Confirma la transacción" -ForegroundColor White
    exit 1
}

# Verificar balance
Write-Host "Verificando balance..." -ForegroundColor Yellow
try {
    $balance = soroban account balance --identity temp-wallet --network testnet
    Write-Host "💰 Balance: $balance" -ForegroundColor Green
} catch {
    Write-Host "❌ No se pudo obtener el balance" -ForegroundColor Red
}

# Verificar secuencia
Write-Host "Verificando secuencia de transacciones..." -ForegroundColor Yellow
try {
    $sequence = soroban account fetch --identity temp-wallet --network testnet | Select-String "sequence"
    if ($sequence) {
        Write-Host "📊 Secuencia: $sequence" -ForegroundColor Green
    } else {
        Write-Host "📊 Secuencia: No disponible" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ No se pudo obtener la secuencia" -ForegroundColor Red
}

# Verificar enlaces útiles
Write-Host ""
Write-Host "=== ENLACES ÚTILES ===" -ForegroundColor Cyan
Write-Host "🔍 Ver tu cuenta: https://testnet.steexp.com/account/$yourAddress" -ForegroundColor White
Write-Host "💰 Obtener fondos: https://laboratory.stellar.org/#account-creator?network=testnet" -ForegroundColor White
Write-Host "📊 Explorar testnet: https://testnet.steexp.com" -ForegroundColor White

# Limpiar identidad temporal
Write-Host ""
Write-Host "Limpiando configuración temporal..." -ForegroundColor Yellow
soroban config identity remove temp-wallet

Write-Host ""
Write-Host "=== RESUMEN ===" -ForegroundColor Cyan
Write-Host "✅ Tu wallet está configurada correctamente" -ForegroundColor Green
Write-Host "✅ Puedes usar esta clave secreta para probar tu contrato" -ForegroundColor Green
Write-Host ""
Write-Host "Para probar tu contrato:" -ForegroundColor Yellow
Write-Host ".\test-with-wallet.ps1 -YourSecretKey '$SecretKey' -ContractId 'ID_DEL_CONTRATO'" -ForegroundColor White


