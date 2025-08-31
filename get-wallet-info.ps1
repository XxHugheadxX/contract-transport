# Script para obtener información de tu wallet de forma segura
Write-Host "=== INFORMACIÓN DE TU WALLET ===" -ForegroundColor Cyan

Write-Host ""
Write-Host "Para probar tu contrato con tu wallet, necesitas:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. TU CLAVE SECRETA (Secret Key)" -ForegroundColor Red
Write-Host "   • Formato: S... (56 caracteres)" -ForegroundColor White
Write-Host "   • Se encuentra en tu wallet de Stellar" -ForegroundColor White
Write-Host "   • NUNCA la compartas con nadie" -ForegroundColor White
Write-Host ""
Write-Host "2. ID DEL CONTRATO DESPLEGADO" -ForegroundColor Red
Write-Host "   • Se obtiene después de desplegar el contrato" -ForegroundColor White
Write-Host "   • Se guarda en contract-id.txt" -ForegroundColor White
Write-Host ""

# Verificar si ya tienes el contrato desplegado
if (Test-Path "contract-id.txt") {
    $contractId = Get-Content "contract-id.txt" -Raw
    Write-Host "✅ Contrato encontrado: $contractId" -ForegroundColor Green
} else {
    Write-Host "❌ No se encontró contract-id.txt" -ForegroundColor Red
    Write-Host "   Primero debes desplegar el contrato usando deploy-testnet.ps1" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== DÓNDE ENCONTRAR TU CLAVE SECRETA ===" -ForegroundColor Cyan

Write-Host ""
Write-Host "🔐 En StellarX:" -ForegroundColor Yellow
Write-Host "   • Ve a Settings > Security > Show Secret Key" -ForegroundColor White
Write-Host ""

Write-Host "🔐 En StellarTerm:" -ForegroundColor Yellow
Write-Host "   • Ve a Settings > Show Secret Key" -ForegroundColor White
Write-Host ""

Write-Host "🔐 En LOBSTR:" -ForegroundColor Yellow
Write-Host "   • Ve a Settings > Security > Export Private Key" -ForegroundColor White
Write-Host ""

Write-Host "🔐 En otras wallets:" -ForegroundColor Yellow
Write-Host "   • Busca opciones como 'Show Secret Key', 'Export Private Key'" -ForegroundColor White
Write-Host "   • O 'Reveal Secret Key'" -ForegroundColor White

Write-Host ""
Write-Host "=== IMPORTANTE ===" -ForegroundColor Red
Write-Host "⚠️  NUNCA compartas tu clave secreta" -ForegroundColor Red
Write-Host "⚠️  Solo úsala en tu computadora personal" -ForegroundColor Red
Write-Host "⚠️  No la subas a repositorios o chats" -ForegroundColor Red
Write-Host "⚠️  Testnet es seguro, pero mantén buenas prácticas" -ForegroundColor Red

Write-Host ""
Write-Host "=== PRÓXIMOS PASOS ===" -ForegroundColor Cyan
Write-Host "1. Obtén tu clave secreta de tu wallet" -ForegroundColor White
Write-Host "2. Asegúrate de tener fondos en testnet" -ForegroundColor White
Write-Host "3. Ejecuta: .\test-with-wallet.ps1 -YourSecretKey 'TU_CLAVE' -ContractId 'ID_CONTRATO'" -ForegroundColor White
Write-Host ""

# Crear ejemplo de uso
Write-Host "=== EJEMPLO DE USO ===" -ForegroundColor Cyan
Write-Host ".\test-with-wallet.ps1 -YourSecretKey 'SABCDEF123456789...' -ContractId 'CABCDEF123456789...'" -ForegroundColor White
Write-Host ""


