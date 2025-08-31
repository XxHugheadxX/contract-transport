const http = require('http');

console.log('🔍 Probando la aplicación en http://localhost:3000...');
console.log('⏳ Esperando respuesta del servidor...\n');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/',
  method: 'GET',
  timeout: 10000
};

const req = http.request(options, (res) => {
  console.log(`✅ Estado del servidor: ${res.statusCode}`);
  console.log(`📋 Headers: ${JSON.stringify(res.headers, null, 2)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('\n🎉 ¡Respuesta recibida correctamente!');
    console.log('🌐 La aplicación está funcionando en http://localhost:3000');
    console.log('\n📱 Pasos para usar la aplicación:');
    console.log('1. Abre tu navegador en http://localhost:3000');
    console.log('2. Verifica que Freighter Wallet esté instalado');
    console.log('3. Haz clic en "Conectar con Freighter"');
    console.log('4. Si hay errores, revisa la consola del navegador (F12)');
    console.log('5. Verifica la información de depuración en la página');
    console.log('\n🔧 Si hay problemas:');
    console.log('- Asegúrate de que Freighter esté instalado');
    console.log('- Verifica que esté configurado para testnet');
    console.log('- Revisa la consola del navegador para errores');
    console.log('- Usa la información de depuración en la página');
  });
});

req.on('error', (e) => {
  console.error(`❌ Error: ${e.message}`);
  console.log('\n🔧 Posibles soluciones:');
  console.log('1. Verifica que el servidor esté ejecutándose');
  console.log('2. Asegúrate de que el puerto 3000 esté libre');
  console.log('3. Revisa si hay errores en la consola del servidor');
});

req.on('timeout', () => {
  console.error('⏰ Timeout: El servidor no respondió en 10 segundos');
  req.destroy();
});

req.end();
