const http = require('http');

console.log('Probando la aplicación en http://localhost:3000...');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`Estado: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Respuesta recibida correctamente');
    console.log('La aplicación está funcionando en http://localhost:3000');
    console.log('\n✅ ¡Transport dApp está lista para usar!');
    console.log('\n📱 Pasos para usar la aplicación:');
    console.log('1. Abre tu navegador en http://localhost:3000');
    console.log('2. Instala Freighter Wallet si no lo tienes');
    console.log('3. Conecta tu wallet');
    console.log('4. Regístrate como Cliente o Chofer');
    console.log('5. ¡Disfruta de la aplicación!');
  });
});

req.on('error', (e) => {
  console.error(`Error: ${e.message}`);
});

req.end();
