// 🔐 CONFIGURACIÓN DEL WALLET REAL PARA TRANSPORTAPP
// Configuración segura para integración con Stellar/Soroban

export const WALLET_CONFIG = {
  // 🌟 CONFIGURACIÓN DE RED
  network: 'testnet', // Cambiar a 'mainnet' cuando esté listo
  
  // 🔑 SECRET KEY DEL USUARIO (REEMPLAZAR CON TU KEY REAL)
  secretKey: process.env.REACT_APP_WALLET_SECRET_KEY || 'your-secret-key-here',
  
  // 🌐 CONFIGURACIÓN DE REDES
  networks: {
    testnet: {
      rpcUrl: 'https://soroban-testnet.stellar.org',
      networkPassphrase: 'Test SDF Network ; September 2015',
      horizonUrl: 'https://horizon-testnet.stellar.org',
      contractId: process.env.REACT_APP_CONTRACT_ID || 'your-contract-id-here'
    },
    mainnet: {
      rpcUrl: 'https://soroban-mainnet.stellar.org',
      networkPassphrase: 'Public Global Stellar Network ; September 2015',
      horizonUrl: 'https://horizon.stellar.org',
      contractId: process.env.REACT_APP_MAINNET_CONTRACT_ID || 'your-mainnet-contract-id'
    }
  },
  
  // 💰 CONFIGURACIÓN DE TOKENS
  tokens: {
    native: 'XLM',
    custom: 'TRANSPORT',
    customIssuer: process.env.REACT_APP_TOKEN_ISSUER || 'your-token-issuer-here'
  },
  
  // 🔒 CONFIGURACIÓN DE SEGURIDAD
  security: {
    // Tiempo de expiración para transacciones (en segundos)
    transactionTimeout: 30,
    // Número máximo de intentos de reintento
    maxRetries: 3,
    // Delay entre reintentos (en milisegundos)
    retryDelay: 1000
  }
};

// 🎯 FUNCIÓN PARA OBTENER CONFIGURACIÓN ACTUAL
export const getCurrentNetworkConfig = () => {
  return WALLET_CONFIG.networks[WALLET_CONFIG.network];
};

// 🔑 FUNCIÓN PARA OBTENER SECRET KEY
export const getSecretKey = () => {
  return WALLET_CONFIG.secretKey;
};

// 🌐 FUNCIÓN PARA CAMBIAR RED
export const switchNetwork = (newNetwork) => {
  if (WALLET_CONFIG.networks[newNetwork]) {
    WALLET_CONFIG.network = newNetwork;
    return true;
  }
  return false;
};

// 📋 FUNCIÓN PARA OBTENER INFORMACIÓN DEL WALLET
export const getWalletInfo = () => {
  const currentConfig = getCurrentNetworkConfig();
  return {
    network: WALLET_CONFIG.network,
    rpcUrl: currentConfig.rpcUrl,
    horizonUrl: currentConfig.horizonUrl,
    contractId: currentConfig.contractId,
    networkPassphrase: currentConfig.networkPassphrase,
    hasSecretKey: WALLET_CONFIG.secretKey !== 'your-secret-key-here'
  };
};

