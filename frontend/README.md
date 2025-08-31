# 🚗 Transport dApp

Sistema de transporte descentralizado construido con React, Stellar y Freighter, integrando oráculos para tipos de cambio USD/BOB.

## ✨ Características

- **🔐 Autenticación con Freighter**: Conexión segura de wallet Stellar
- **👥 Sistema de Roles**: Cliente y Chofer con interfaces separadas
- **💱 Oráculo de Tipos de Cambio**: Integración con DolarApi y fallbacks
- **🌐 Testnet Ready**: Configurado para pruebas en Stellar testnet
- **📱 Diseño Responsivo**: Interfaz moderna con TailwindCSS
- **🔒 Rutas Protegidas**: Sistema de autorización basado en roles
- **💾 Persistencia Local**: Almacenamiento de sesión y preferencias

## 🚀 Instalación

### Prerrequisitos

- **Node.js** (versión 18 o superior)
- **npm** o **yarn**
- **Freighter Wallet** instalado en tu navegador
- **Cuenta en Stellar testnet** con fondos

### 1. Clonar el repositorio

```bash
git clone <tu-repositorio>
cd contract-transport/frontend
```

### 2. Instalar dependencias

```bash
npm install
# o
yarn install
```

### 3. Configurar Freighter

1. Instala [Freighter](https://www.freighter.app) en tu navegador
2. Crea una nueva cuenta o importa una existente
3. Cambia a **TESTNET** en la configuración
4. Obtén fondos de prueba desde [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=testnet)

### 4. Ejecutar la aplicación

```bash
npm run dev
# o
yarn dev
```

La aplicación se abrirá en `http://localhost:3000`

## 🏗️ Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/           # Componentes de autenticación
│   │   ├── client/         # Interfaz del cliente
│   │   ├── driver/         # Interfaz del chofer
│   │   ├── layout/         # Componentes de layout
│   │   ├── shared/         # Componentes compartidos
│   │   └── ui/             # Componentes de UI
│   ├── contexts/           # Contextos de React
│   │   ├── AuthContext.js  # Autenticación y sesión
│   │   └── OracleContext.js # Oráculo de tipos de cambio
│   ├── App.js              # Componente principal
│   ├── main.jsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── public/                 # Archivos estáticos
├── package.json            # Dependencias
├── tailwind.config.js      # Configuración de TailwindCSS
├── vite.config.js          # Configuración de Vite
└── README.md               # Este archivo
```

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
VITE_STELLAR_NETWORK=testnet
VITE_CONTRACT_ID=tu_contract_id_aqui
VITE_DOLAR_API_URL=https://dolarapi.com/v1/dolares
```

### Configuración de TailwindCSS

El proyecto incluye una configuración personalizada de TailwindCSS con:

- Colores personalizados para Stellar
- Componentes reutilizables
- Animaciones personalizadas
- Tipografía optimizada

## 📱 Uso de la Aplicación

### 1. Conectar Wallet

1. Abre la aplicación en tu navegador
2. Haz clic en "Conectar con Freighter"
3. Confirma la conexión en la extensión
4. Verifica que estés en TESTNET

### 2. Registro de Usuario

1. Selecciona tu rol: **Cliente** o **Chofer**
2. Completa tu información personal
3. Si eres chofer, agrega información del vehículo
4. Confirma el registro

### 3. Funcionalidades por Rol

#### 👤 Cliente
- **Dashboard**: Resumen de actividad
- **Solicitar Servicio**: Crear nuevas solicitudes de viaje
- **Historial**: Ver viajes anteriores
- **Perfil**: Gestionar información personal

#### 🚗 Chofer
- **Dashboard**: Resumen de ganancias y viajes
- **Solicitudes**: Ver y gestionar solicitudes de viaje
- **Ganancias**: Historial de pagos recibidos
- **Perfil**: Información profesional y del vehículo

### 4. Tipos de Cambio

La aplicación muestra automáticamente:
- **Tipo Oficial**: Desde DolarApi
- **Tipo Paralelo**: Desde BolivianBlue o estimado
- **Actualizaciones**: Cada 30 minutos
- **Fallbacks**: APIs de respaldo si fallan las principales

## 🔌 Integración con Contratos

### Llamadas al Contrato

```javascript
// Ejemplo de registro de chofer
const result = await sorobanClient.invoke({
  contractId: contractId,
  method: 'registrar_chofer',
  args: [
    sorobanClient.footprint(choferId),
    sorobanClient.footprint(walletAddress)
  ],
  source: wallet
});
```

### Funciones Disponibles

- `registrar_chofer`: Registrar nuevo chofer
- `pagar_viaje`: Procesar pago de viaje
- `get_chofer_wallet`: Obtener wallet de chofer
- `get_viajes_pasajero`: Historial de viajes
- `get_reward_config`: Configuración de recompensas

## 🧪 Testing

### Ejecutar Tests

```bash
npm run test
# o
yarn test
```

### Tests Disponibles

- **Unit Tests**: Componentes individuales
- **Integration Tests**: Flujos de usuario
- **Contract Tests**: Interacción con contratos
- **E2E Tests**: Flujos completos

## 🚀 Despliegue

### Build de Producción

```bash
npm run build
# o
yarn build
```

### Desplegar en Vercel

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Despliega automáticamente

### Desplegar en Netlify

1. Conecta tu repositorio a Netlify
2. Configura el directorio de build: `dist`
3. Configura las variables de entorno

## 🔒 Seguridad

### Mejores Prácticas

- **Validación de Entrada**: Todos los formularios están validados
- **Sanitización**: Datos limpiados antes de procesar
- **HTTPS**: Conexiones seguras en producción
- **Rate Limiting**: Protección contra ataques de fuerza bruta

### Auditoría de Seguridad

```bash
npm audit
# o
yarn audit
```

## 🐛 Troubleshooting

### Problemas Comunes

#### Freighter no se conecta
- Verifica que la extensión esté instalada
- Asegúrate de estar en TESTNET
- Revisa la consola del navegador

#### Error de tipos de cambio
- Verifica la conectividad a internet
- Los fallbacks se activan automáticamente
- Revisa la consola para errores específicos

#### Problemas de build
- Limpia `node_modules` y reinstala
- Verifica la versión de Node.js
- Revisa la configuración de Vite

### Logs y Debugging

```bash
# Modo debug
DEBUG=* npm run dev

# Ver logs detallados
npm run dev -- --debug
```

## 🤝 Contribución

### Guía de Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Estándares de Código

- **ESLint**: Configuración estricta habilitada
- **Prettier**: Formateo automático de código
- **Husky**: Hooks de git para validación
- **Commitizen**: Mensajes de commit estandarizados

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🙏 Agradecimientos

- **Stellar Development Foundation** por la plataforma
- **Freighter Team** por la wallet
- **DolarApi** por los tipos de cambio
- **TailwindCSS** por el framework de CSS
- **Vite** por el bundler rápido

## 📞 Soporte

### Canales de Ayuda

- **Issues**: [GitHub Issues](https://github.com/tu-usuario/contract-transport/issues)
- **Discord**: [Servidor de la comunidad](https://discord.gg/tu-servidor)
- **Email**: soporte@transportdapp.com

### Documentación Adicional

- [Stellar Documentation](https://developers.stellar.org/)
- [Freighter Documentation](https://docs.freighter.app/)
- [Soroban Documentation](https://soroban.stellar.org/)

---

**¡Disfruta usando Transport dApp! 🚗✨**
