const { execSync } = require('child_process');

console.log('Instalando lucide-react...');

try {
  execSync('npm install lucide-react', { stdio: 'inherit' });
  console.log('✅ lucide-react instalado correctamente!');
} catch (error) {
  console.error('Error instalando lucide-react:', error.message);
  process.exit(1);
}
