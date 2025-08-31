# Script de instalación y ejecución rápida para Transport dApp
Write-Host "=== 🚗 TRANSPORT DAPP - INSTALACIÓN RÁPIDA ===" -ForegroundColor Cyan

Write-Host ""
Write-Host "🔍 Verificando Node.js..." -ForegroundColor Yellow

# Verificar si Node.js está instalado
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js encontrado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ ERROR: Node.js no está instalado" -ForegroundColor Red
    Write-Host ""
    Write-Host "SOLUCIÓN:" -ForegroundColor Yellow
    Write-Host "1. Descarga Node.js desde: https://nodejs.org/" -ForegroundColor White
    Write-Host "2. Instala la versión LTS (18.x o superior)" -ForegroundColor White
    Write-Host "3. Reinicia tu terminal" -ForegroundColor White
    Write-Host "4. Ejecuta este script de nuevo" -ForegroundColor White
    exit 1
}

# Verificar versión mínima de Node.js
$nodeMajorVersion = [int]($nodeVersion -replace 'v', '' -split '\.')[0]
if ($nodeMajorVersion -lt 18) {
    Write-Host "❌ ERROR: Node.js versión 18 o superior requerida" -ForegroundColor Red
    Write-Host "Versión actual: $nodeVersion" -ForegroundColor White
    Write-Host "Por favor actualiza Node.js" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "🔍 Verificando npm..." -ForegroundColor Yellow

# Verificar npm
try {
    $npmVersion = npm --version
    Write-Host "✅ npm encontrado: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ ERROR: npm no está disponible" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Instalando dependencias..." -ForegroundColor Yellow

# Instalar dependencias
try {
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Dependencias instaladas correctamente" -ForegroundColor Green
    } else {
        throw "Error en npm install"
    }
} catch {
    Write-Host "❌ ERROR: No se pudieron instalar las dependencias" -ForegroundColor Red
    Write-Host "Error: $_" -ForegroundColor White
    exit 1
}

Write-Host ""
Write-Host "🔍 Verificando Freighter..." -ForegroundColor Yellow

# Verificar si Freighter está instalado
Write-Host "ℹ️  Para usar la aplicación necesitas:" -ForegroundColor Blue
Write-Host "1. Instalar Freighter desde: https://www.freighter.app" -ForegroundColor White
Write-Host "2. Crear una cuenta en TESTNET" -ForegroundColor White
Write-Host "3. Obtener fondos de prueba desde: https://laboratory.stellar.org/#account-creator?network=testnet" -ForegroundColor White

Write-Host ""
Write-Host "🚀 Iniciando la aplicación..." -ForegroundColor Green

# Iniciar la aplicación
try {
    Write-Host "La aplicación se abrirá en tu navegador en unos segundos..." -ForegroundColor White
    Write-Host "Si no se abre automáticamente, ve a: http://localhost:3000" -ForegroundColor White
    Write-Host ""
    Write-Host "Presiona Ctrl+C para detener la aplicación" -ForegroundColor Yellow
    
    npm run dev
} catch {
    Write-Host "❌ ERROR: No se pudo iniciar la aplicación" -ForegroundColor Red
    Write-Host "Error: $_" -ForegroundColor White
    exit 1
}
