# Script de configuración automática para el frontend
Write-Host "=== 🚀 CONFIGURACIÓN AUTOMÁTICA DEL FRONTEND ===" -ForegroundColor Cyan

Write-Host ""
Write-Host "🎯 OBJETIVO: Configurar e instalar el frontend de Transport App" -ForegroundColor Yellow

Write-Host ""
Write-Host "=== PASO 1: VERIFICAR NODE.JS ===" -ForegroundColor Green

try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js instalado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ PROBLEMA: Node.js no está instalado" -ForegroundColor Red
    Write-Host "SOLUCIÓN: Instala Node.js desde https://nodejs.org/" -ForegroundColor Yellow
    Write-Host "Recomendado: Versión LTS (18.x o superior)" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "=== PASO 2: VERIFICAR NPM ===" -ForegroundColor Green

try {
    $npmVersion = npm --version
    Write-Host "✅ npm instalado: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ PROBLEMA: npm no está disponible" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=== PASO 3: NAVEGAR AL DIRECTORIO FRONTEND ===" -ForegroundColor Green

try {
    Set-Location "frontend"
    Write-Host "✅ Directorio frontend encontrado" -ForegroundColor Green
} catch {
    Write-Host "❌ PROBLEMA: No se pudo acceder al directorio frontend" -ForegroundColor Red
    Write-Host "Verifica que estés en el directorio raíz del proyecto" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "=== PASO 4: INSTALAR DEPENDENCIAS ===" -ForegroundColor Green

Write-Host "📦 Instalando dependencias (esto puede tomar varios minutos)..." -ForegroundColor White

try {
    npm install
    Write-Host "✅ Dependencias instaladas exitosamente" -ForegroundColor Green
} catch {
    Write-Host "❌ ERROR: No se pudieron instalar las dependencias" -ForegroundColor Red
    Write-Host "Verifica tu conexión a internet y permisos de escritura" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "=== PASO 5: VERIFICAR INSTALACIÓN ===" -ForegroundColor Green

try {
    $packageJson = Get-Content "package.json" | ConvertFrom-Json
    Write-Host "✅ Proyecto configurado: $($packageJson.name)" -ForegroundColor Green
    Write-Host "   Versión: $($packageJson.version)" -ForegroundColor White
    Write-Host "   Descripción: $($packageJson.description)" -ForegroundColor White
} catch {
    Write-Host "❌ ERROR: No se pudo verificar la configuración" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=== PASO 6: CREAR ARCHIVO DE CONFIGURACIÓN ===" -ForegroundColor Green

try {
    $envContent = @"
# Configuración del Frontend
REACT_APP_CONTRACT_ID=CAVEUW56FPSLPRU4MQXV2JLK5UKEH2H2IZBEKPJFWSCWFWID6565SIY2
REACT_APP_NETWORK=testnet
REACT_APP_SOROBAN_RPC=https://soroban-testnet.stellar.org
REACT_APP_APP_NAME=Transport App
REACT_APP_APP_VERSION=1.0.0
"@
    
    $envContent | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "✅ Archivo .env creado con configuración del contrato" -ForegroundColor Green
} catch {
    Write-Host "⚠️ ADVERTENCIA: No se pudo crear el archivo .env" -ForegroundColor Yellow
    Write-Host "Puedes crearlo manualmente con la configuración del contrato" -ForegroundColor White
}

Write-Host ""
Write-Host "=== PASO 7: VERIFICAR ESTRUCTURA DEL PROYECTO ===" -ForegroundColor Green

$requiredFiles = @(
    "src/App.js",
    "src/index.js",
    "src/components/Header.js",
    "src/components/Footer.js",
    "src/pages/Home.js",
    "src/pages/Payment.js",
    "src/styles/GlobalStyles.js",
    "src/config/contract.js",
    "public/index.html",
    "package.json"
)

$missingFiles = @()

foreach ($file in $requiredFiles) {
    if (Test-Path $file) {
        Write-Host "✅ $file" -ForegroundColor Green
    } else {
        Write-Host "❌ $file (FALTANTE)" -ForegroundColor Red
        $missingFiles += $file
    }
}

if ($missingFiles.Count -gt 0) {
    Write-Host ""
    Write-Host "⚠️ ADVERTENCIA: Faltan algunos archivos importantes" -ForegroundColor Yellow
    Write-Host "Esto puede causar problemas al ejecutar la aplicación" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== PASO 8: INICIAR APLICACIÓN ===" -ForegroundColor Green

Write-Host "🚀 Para iniciar la aplicación, ejecuta:" -ForegroundColor Yellow
Write-Host ""
Write-Host "   npm start" -ForegroundColor White
Write-Host ""
Write-Host "📱 La aplicación se abrirá en: http://localhost:3000" -ForegroundColor White

Write-Host ""
Write-Host "=== COMANDOS ÚTILES ===" -ForegroundColor Cyan

Write-Host "🔧 Desarrollo:" -ForegroundColor Yellow
Write-Host "   npm start          # Inicia servidor de desarrollo" -ForegroundColor White
Write-Host "   npm run build     # Construye para producción" -ForegroundColor White
Write-Host "   npm test          # Ejecuta pruebas" -ForegroundColor White

Write-Host ""
Write-Host "📁 Estructura del proyecto:" -ForegroundColor Yellow
Write-Host "   src/components/   # Componentes reutilizables" -ForegroundColor White
Write-Host "   src/pages/        # Páginas de la aplicación" -ForegroundColor White
Write-Host "   src/styles/       # Estilos globales" -ForegroundColor White
Write-Host "   src/config/       # Configuración del contrato" -ForegroundColor White

Write-Host ""
Write-Host "🎉 === CONFIGURACIÓN COMPLETADA ===" -ForegroundColor Green
Write-Host ""
Write-Host "💡 PRÓXIMOS PASOS:" -ForegroundColor Yellow
Write-Host "   1. Ejecuta 'npm start' para iniciar la aplicación" -ForegroundColor White
Write-Host "   2. Abre http://localhost:3000 en tu navegador" -ForegroundColor White
Write-Host "   3. Explora las diferentes páginas y funcionalidades" -ForegroundColor White
Write-Host "   4. Personaliza el diseño según tus necesidades" -ForegroundColor White
Write-Host ""
Write-Host "🚀 ¡Tu frontend está listo para usar!" -ForegroundColor Cyan
Write-Host ""
Write-Host "❓ ¿Necesitas ayuda con algún paso específico?" -ForegroundColor Yellow
Write-Host "Dime exactamente qué error ves y te ayudo a solucionarlo." -ForegroundColor White
