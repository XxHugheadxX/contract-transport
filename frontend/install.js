const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Instalando dependencias...');

try {
  // Verificar si package.json existe
  if (!fs.existsSync('package.json')) {
    console.error('package.json no encontrado');
    process.exit(1);
  }

  // Instalar dependencias
  console.log('Ejecutando npm install...');
  execSync('npm install', { stdio: 'inherit' });
  
  console.log('Dependencias instaladas correctamente!');
  console.log('Ahora puedes ejecutar: node node_modules/vite/bin/vite.js');
  
} catch (error) {
  console.error('Error instalando dependencias:', error.message);
  process.exit(1);
}
