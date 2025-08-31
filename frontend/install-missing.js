const { execSync } = require('child_process');

console.log('Instalando dependencias faltantes...');

try {
  console.log('Instalando styled-components...');
  execSync('npm install styled-components', { stdio: 'inherit' });
  
  console.log('Instalando framer-motion...');
  execSync('npm install framer-motion', { stdio: 'inherit' });
  
  console.log('Instalando react-icons...');
  execSync('npm install react-icons', { stdio: 'inherit' });
  
  console.log('✅ Todas las dependencias faltantes han sido instaladas!');
  console.log('Ahora puedes ejecutar: node node_modules/vite/bin/vite.js');
  
} catch (error) {
  console.error('Error instalando dependencias:', error.message);
  process.exit(1);
}
