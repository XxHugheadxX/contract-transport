# Script para probar el contrato de transporte con Freighter Wallet
param(
    [string]$ContractId = ""
)

Write-Host "=== PRUEBA DEL CONTRATO CON FREIGHTER WALLET ===" -ForegroundColor Cyan

# Verificar que Soroban esté instalado
try {
    $sorobanVersion = soroban --version
    Write-Host "Soroban CLI encontrado: $sorobanVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Soroban CLI no está instalado. Ejecuta primero install-soroban.ps1" -ForegroundColor Red
    exit 1
}

# Verificar parámetro
if ([string]::IsNullOrEmpty($ContractId)) {
    Write-Host "ERROR: Debes proporcionar el ID del contrato" -ForegroundColor Red
    Write-Host "Uso: .\test-with-freighter.ps1 -ContractId 'CONTRACT_ID'" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "=== CONFIGURACIÓN DE FREIGHTER ===" -ForegroundColor Cyan

# Configurar red de testnet
Write-Host "Configurando red de testnet..." -ForegroundColor Yellow
soroban config network add --global testnet

# Verificar si Freighter está disponible
Write-Host "Verificando Freighter..." -ForegroundColor Yellow
try {
    $freighterVersion = soroban config identity list --global | Select-String "freighter"
    if ($freighterVersion) {
        Write-Host "✅ Freighter encontrado en la configuración" -ForegroundColor Green
    } else {
        Write-Host "ℹ️  Freighter no está configurado aún" -ForegroundColor Yellow
    }
} catch {
    Write-Host "ℹ️  Freighter no está configurado aún" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== PASOS PARA CONFIGURAR FREIGHTER ===" -ForegroundColor Cyan

Write-Host "1. Abre Freighter en tu navegador" -ForegroundColor White
Write-Host "2. Cambia a la red TESTNET" -ForegroundColor White
Write-Host "3. Ve a Settings > Developer > Connect to Soroban CLI" -ForegroundColor White
Write-Host "4. Copia la clave secreta que aparece" -ForegroundColor White
Write-Host "5. Ejecuta el siguiente comando:" -ForegroundColor White
Write-Host ""

Write-Host "soroban config identity add --global freighter --secret-key 'TU_CLAVE_SECRETA'" -ForegroundColor Green

Write-Host ""
Write-Host "=== DESPUÉS DE CONFIGURAR FREIGHTER ===" -ForegroundColor Cyan

# Crear script de pruebas con Freighter
$freighterTestScript = @"
# Pruebas con Freighter Wallet
Write-Host "=== PRUEBAS CON FREIGHTER WALLET ===" -ForegroundColor Cyan

# Obtener tu dirección
Write-Host "Obteniendo tu dirección..." -ForegroundColor Yellow
`$yourAddress = soroban config identity address freighter
Write-Host "Tu dirección: `$yourAddress" -ForegroundColor Green

# Obtener configuración del contrato
Write-Host "Obteniendo configuración del contrato..." -ForegroundColor Yellow
soroban contract invoke --id $ContractId --identity freighter --network testnet -- get-reward-config

# Obtener admin del contrato
Write-Host "Obteniendo admin del contrato..." -ForegroundColor Yellow
soroban contract invoke --id $ContractId --identity freighter --network testnet -- get-admin

# Obtener tus viajes
Write-Host "Obteniendo tus viajes..." -ForegroundColor Yellow
soroban contract invoke --id $ContractId --identity freighter --network testnet -- get-viajes-pasajero --pasajero `$yourAddress

# Registrar chofer (si quieres ser chofer)
Write-Host "Registrando chofer..." -ForegroundColor Yellow
soroban contract invoke --id $ContractId --identity freighter --network testnet -- registrar-chofer --chofer-id "FREIGHTER_CHOFER" --wallet-chofer `$yourAddress

Write-Host "=== PRUEBAS COMPLETADAS ===" -ForegroundColor Green
"@

$freighterTestScript | Out-File -FilePath "freighter-tests.ps1" -Encoding UTF8

Write-Host "Script de pruebas con Freighter creado: freighter-tests.ps1" -ForegroundColor Green

Write-Host ""
Write-Host "=== FUNCIONES DISPONIBLES PARA PROBAR ===" -ForegroundColor Cyan

# Función 1: Obtener configuración del contrato
Write-Host "1. Obtener configuración del contrato:" -ForegroundColor Yellow
Write-Host "   soroban contract invoke --id $ContractId --identity freighter --network testnet -- get-reward-config" -ForegroundColor White

# Función 2: Obtener admin del contrato
Write-Host "2. Obtener admin del contrato:" -ForegroundColor Yellow
Write-Host "   soroban contract invoke --id $ContractId --identity freighter --network testnet -- get-admin" -ForegroundColor White

# Función 3: Registrar chofer
Write-Host "3. Registrar chofer:" -ForegroundColor Yellow
Write-Host "   soroban contract invoke --id $ContractId --identity freighter --network testnet -- registrar-chofer --chofer-id 'TU_ID_CHOFER' --wallet-chofer TU_DIRECCION" -ForegroundColor White

# Función 4: Obtener viajes del pasajero
Write-Host "4. Obtener tus viajes:" -ForegroundColor Yellow
Write-Host "   soroban contract invoke --id $ContractId --identity freighter --network testnet -- get-viajes-pasajero --pasajero TU_DIRECCION" -ForegroundColor White

# Función 5: Pagar viaje
Write-Host "5. Pagar viaje:" -ForegroundColor Yellow
Write-Host "   soroban contract invoke --id $ContractId --identity freighter --network testnet -- pagar_viaje --pasajero TU_DIRECCION --chofer-id 'ID_CHOFER' --monto 1000000" -ForegroundColor White

Write-Host ""
Write-Host "=== VENTAJAS DE USAR FREIGHTER ===" -ForegroundColor Cyan
Write-Host "✅ Integración nativa con Soroban CLI" -ForegroundColor Green
Write-Host "✅ Interfaz web fácil de usar" -ForegroundColor Green
Write-Host "✅ Soporte completo para testnet" -ForegroundColor Green
Write-Host "✅ Gestión segura de claves" -ForegroundColor Green
Write-Host "✅ Transacciones firmadas automáticamente" -ForegroundColor Green

Write-Host ""
Write-Host "=== INSTRUCCIONES DE USO ===" -ForegroundColor Cyan
Write-Host "1. Configura Freighter con Soroban CLI (ver pasos arriba)" -ForegroundColor White
Write-Host "2. Ejecuta pruebas rápidas: .\freighter-tests.ps1" -ForegroundColor White
Write-Host "3. O ejecuta comandos individuales copiando de arriba" -ForegroundColor White
Write-Host "4. Asegúrate de tener fondos en testnet" -ForegroundColor White

Write-Host ""
Write-Host "=== ENLACES ÚTILES ===" -ForegroundColor Cyan
Write-Host "• Freighter: https://www.freighter.app" -ForegroundColor White
Write-Host "• Obtener fondos testnet: https://laboratory.stellar.org/#account-creator?network=testnet" -ForegroundColor White
Write-Host "• Explorar testnet: https://testnet.steexp.com" -ForegroundColor White


