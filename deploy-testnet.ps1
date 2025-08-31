# Script para desplegar y probar el contrato de transporte en Soroban Testnet
param(
    [string]$AdminSecret = "",
    [string]$PassengerSecret = "",
    [string]$DriverSecret = ""
)

Write-Host "=== DESPLIEGUE DEL CONTRATO DE TRANSPORTE EN TESTNET ===" -ForegroundColor Cyan

# Verificar que Soroban esté instalado
try {
    $sorobanVersion = soroban --version
    Write-Host "Soroban CLI encontrado: $sorobanVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Soroban CLI no está instalado. Ejecuta primero install-soroban.ps1" -ForegroundColor Red
    exit 1
}

# Configurar red de testnet
Write-Host "Configurando red de testnet..." -ForegroundColor Yellow
soroban config network add --global testnet
soroban config identity add --global testnet-admin --secret-key $AdminSecret
soroban config identity add --global testnet-passenger --secret-key $PassengerSecret
soroban config identity add --global testnet-driver --secret-key $DriverSecret

# Compilar el contrato
Write-Host "Compilando contrato..." -ForegroundColor Yellow
cd contracts/transport
soroban contract build
cd ../..

# Obtener el archivo WASM compilado
$wasmPath = "target/wasm32v1-none/release/transport.wasm"
if (!(Test-Path $wasmPath)) {
    Write-Host "ERROR: No se encontró el archivo WASM compilado" -ForegroundColor Red
    exit 1
}

Write-Host "Contrato compilado exitosamente: $wasmPath" -ForegroundColor Green

# Desplegar el contrato
Write-Host "Desplegando contrato en testnet..." -ForegroundColor Yellow
$deployResult = soroban contract deploy --wasm $wasmPath --identity testnet-admin --network testnet
$contractId = $deployResult.Trim()

Write-Host "Contrato desplegado con ID: $contractId" -ForegroundColor Green

# Guardar el ID del contrato para uso posterior
$contractId | Out-File -FilePath "contract-id.txt" -Encoding UTF8

# Crear un token de prueba (USDC simulado)
Write-Host "Creando token de prueba..." -ForegroundColor Yellow
$tokenResult = soroban contract deploy --wasm "target/wasm32v1-none/release/token.wasm" --identity testnet-admin --network testnet
$tokenId = $tokenResult.Trim()

Write-Host "Token creado con ID: $tokenId" -ForegroundColor Green

# Inicializar el contrato de transporte
Write-Host "Inicializando contrato de transporte..." -ForegroundColor Yellow
soroban contract invoke --id $contractId --identity testnet-admin --network testnet -- initialize --admin $(soroban config identity address testnet-admin) --payment-token $tokenId --nft-contract "GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWHQX" --viajes-for-reward 5

Write-Host "Contrato inicializado exitosamente!" -ForegroundColor Green

# Crear un script de prueba
Write-Host "Creando script de prueba..." -ForegroundColor Yellow
$testScript = @"
# Script de prueba para el contrato de transporte
Write-Host "=== PRUEBAS DEL CONTRATO ===" -ForegroundColor Cyan

# Obtener configuración del contrato
Write-Host "Configuración del contrato:" -ForegroundColor Yellow
soroban contract invoke --id $contractId --identity testnet-admin --network testnet -- get-reward-config

# Obtener admin del contrato
Write-Host "Admin del contrato:" -ForegroundColor Yellow
soroban contract invoke --id $contractId --identity testnet-admin --network testnet -- get-admin

# Registrar un chofer
Write-Host "Registrando chofer..." -ForegroundColor Yellow
soroban contract invoke --id $contractId --identity testnet-driver --network testnet -- registrar-chofer --chofer-id "CHOFER001" --wallet-chofer $(soroban config identity address testnet-driver)

# Obtener wallet del chofer
Write-Host "Wallet del chofer:" -ForegroundColor Yellow
soroban contract invoke --id $contractId --identity testnet-admin --network testnet -- get-chofer-wallet --chofer-id "CHOFER001"

# Simular pago de viaje (requiere tokens)
Write-Host "Simulando pago de viaje..." -ForegroundColor Yellow
# Nota: Esto requiere que el pasajero tenga tokens del token creado

# Obtener viajes del pasajero
Write-Host "Viajes del pasajero:" -ForegroundColor Yellow
soroban contract invoke --id $contractId --identity testnet-passenger --network testnet -- get-viajes-pasajero --pasajero $(soroban config identity address testnet-passenger)

Write-Host "=== PRUEBAS COMPLETADAS ===" -ForegroundColor Green
"@

$testScript | Out-File -FilePath "test-contract.ps1" -Encoding UTF8

Write-Host "=== RESUMEN ===" -ForegroundColor Cyan
Write-Host "Contrato desplegado: $contractId" -ForegroundColor Green
Write-Host "Token creado: $tokenId" -ForegroundColor Green
Write-Host "Script de prueba creado: test-contract.ps1" -ForegroundColor Green
Write-Host ""
Write-Host "Para ejecutar las pruebas:" -ForegroundColor Yellow
Write-Host "1. Asegúrate de tener fondos en testnet" -ForegroundColor White
Write-Host "2. Ejecuta: .\test-contract.ps1" -ForegroundColor White
Write-Host "3. O ejecuta los comandos manualmente usando el ID del contrato" -ForegroundColor White

