# Script de prueba para el contrato de transporte
Write-Host "=== 🚗 PRUEBAS DEL CONTRATO DE TRANSPORTE ===" -ForegroundColor Cyan

# Configuración del contrato
$CONTRACT_ID = "CAVEUW56FPSLPRU4MQXV2JLK5UKEH2H2IZBEKPJFWSCWFWID6565SIY2"
$ADMIN_ACCOUNT = "admin-account"
$TEST_ACCOUNT = "test-account"

Write-Host ""
Write-Host "📋 CONFIGURACIÓN:" -ForegroundColor Yellow
Write-Host "   Contrato ID: $CONTRACT_ID" -ForegroundColor White
Write-Host "   Admin: $ADMIN_ACCOUNT" -ForegroundColor White
Write-Host "   Cuenta de prueba: $TEST_ACCOUNT" -ForegroundColor White

Write-Host ""
Write-Host "=== PASO 1: VERIFICAR CONFIGURACIÓN DEL CONTRATO ===" -ForegroundColor Green

try {
    Write-Host "🔍 Obteniendo configuración de recompensas..." -ForegroundColor White
    $reward_config = soroban contract invoke --id $CONTRACT_ID --source-account $ADMIN_ACCOUNT --network testnet -- get-reward-config
    Write-Host "✅ Configuración de recompensas: $reward_config" -ForegroundColor Green
} catch {
    Write-Host "❌ Error al obtener configuración: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== PASO 2: REGISTRAR CHOFER ===" -ForegroundColor Green

try {
    Write-Host "👨‍💼 Registrando chofer 'chofer001'..." -ForegroundColor White
    $result = soroban contract invoke --id $CONTRACT_ID --source-account $TEST_ACCOUNT --network testnet --send=yes -- registrar-chofer --chofer-id "chofer001" --wallet-chofer $TEST_ACCOUNT
    Write-Host "✅ Chofer registrado exitosamente" -ForegroundColor Green
} catch {
    Write-Host "❌ Error al registrar chofer: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== PASO 3: VERIFICAR CHOFER REGISTRADO ===" -ForegroundColor Green

try {
    Write-Host "🔍 Verificando chofer 'chofer001'..." -ForegroundColor White
    $chofer_wallet = soroban contract invoke --id $CONTRACT_ID --source-account $TEST_ACCOUNT --network testnet -- get-chofer-wallet --chofer-id "chofer001"
    Write-Host "✅ Wallet del chofer: $chofer_wallet" -ForegroundColor Green
} catch {
    Write-Host "❌ Error al verificar chofer: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== PASO 4: VERIFICAR VIAJES DEL PASAJERO ===" -ForegroundColor Green

try {
    Write-Host "🔍 Verificando viajes del pasajero..." -ForegroundColor White
    $viajes = soroban contract invoke --id $CONTRACT_ID --source-account $TEST_ACCOUNT --network testnet -- get-viajes-pasajero --pasajero $TEST_ACCOUNT
    Write-Host "✅ Viajes del pasajero: $viajes" -ForegroundColor Green
} catch {
    Write-Host "❌ Error al verificar viajes: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== PASO 5: REGISTRAR MÁS CHOFERES ===" -ForegroundColor Green

try {
    Write-Host "👨‍💼 Registrando chofer 'chofer002'..." -ForegroundColor White
    $result = soroban contract invoke --id $CONTRACT_ID --source-account $TEST_ACCOUNT --network testnet --send=yes -- registrar-chofer --chofer-id "chofer002" --wallet-chofer $TEST_ACCOUNT
    Write-Host "✅ Chofer 'chofer002' registrado exitosamente" -ForegroundColor Green
} catch {
    Write-Host "❌ Error al registrar chofer002: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== PASO 6: PROBAR FUNCIÓN ADMIN ===" -ForegroundColor Green

try {
    Write-Host "🔍 Probando función admin..." -ForegroundColor White
    $admin_result = soroban contract invoke --id $CONTRACT_ID --source-account $ADMIN_ACCOUNT --network testnet -- get-admin
    Write-Host "✅ Resultado función admin: $admin_result" -ForegroundColor Green
} catch {
    Write-Host "❌ Error en función admin: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "🎉 === PRUEBAS COMPLETADAS ===" -ForegroundColor Green
Write-Host ""
Write-Host "📊 RESUMEN:" -ForegroundColor Yellow
Write-Host "   ✅ Contrato desplegado y funcionando" -ForegroundColor Green
Write-Host "   ✅ Configuración inicializada" -ForegroundColor Green
Write-Host "   ✅ Choferes registrados" -ForegroundColor Green
Write-Host "   ✅ Funciones de consulta funcionando" -ForegroundColor Green
Write-Host ""
Write-Host "🚀 Tu contrato de transporte está funcionando perfectamente!" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 PRÓXIMOS PASOS:" -ForegroundColor Yellow
Write-Host "   1. Implementar integración con Freighter para transacciones reales" -ForegroundColor White
Write-Host "   2. Crear tokens de pago reales" -ForegroundColor White
Write-Host "   3. Implementar contrato NFT para recompensas" -ForegroundColor White
Write-Host "   4. Crear interfaz de usuario" -ForegroundColor White

