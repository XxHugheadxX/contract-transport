// 🌟 CONFIGURACIÓN DE TESTNET PARA TRANSPORTAPP
// Configuración para pruebas en la red de testnet de Stellar

// 🔑 CONFIGURACIÓN DEL WALLET DE TESTNET
// IMPORTANTE: Reemplaza 'your-secret-key-here' con tu secret key real de testnet
export const TESTNET_CONFIG = {
  // 🌟 RED
  network: 'testnet',
  
  // 🔑 SECRET KEY - REEMPLAZAR CON TU KEY REAL
  secretKey: '11111111111112y2i8sPxC9dy82iv5KoqhPmXZk93Dxph81vsnKDGEu7gfr9BRPo8ucdcWWPrwTjgLfBZ5wqKxhbLDnheeQAJ66x5fDFLQoq', // ⚠️ CAMBIAR AQUÍ
  
  // 🌐 ENDPOINTS DE TESTNET
  rpcUrl: 'https://soroban-testnet.stellar.org',
  horizonUrl: 'https://horizon-testnet.stellar.org',
  networkPassphrase: 'Test SDF Network ; September 2015',
  
  // 📜 CONTRATO (OPCIONAL)
  contractId: 'your-contract-id-here',
  
  // 💰 TOKENS
  nativeToken: 'XLM',
  customToken: 'TRANSPORT',
  tokenIssuer: 'your-token-issuer-here',
  
  // 🔒 SEGURIDAD
  transactionTimeout: 30,
  maxRetries: 3,
  retryDelay: 1000
};

// 🎯 FUNCIÓN PARA VERIFICAR CONFIGURACIÓN
export const validateTestnetConfig = () => {
  const issues = [];
  
  if (!TESTNET_CONFIG.secretKey || TESTNET_CONFIG.secretKey === '11111111111112y2i8sPxC9dy82iv5KoqhPmXZk93Dxph81vsnKDGEu7gfr9BRPo8ucdcWWPrwTjgLfBZ5wqKxhbLDnheeQAJ66x5fDFLQoq') {
    issues.push('❌ Secret key no configurada. Debes configurar tu secret key real de testnet.');
  }
  
  if (TESTNET_CONFIG.secretKey && TESTNET_CONFIG.secretKey.length < 50) {
    issues.push('❌ Secret key parece ser muy corta. Verifica que sea la correcta.');
  }
  
  if (issues.length === 0) {
    return { valid: true, message: '✅ Configuración de testnet válida' };
  } else {
    return { valid: false, issues };
  }
};

// 📋 FUNCIÓN PARA OBTENER INFORMACIÓN DE CONFIGURACIÓN
export const getTestnetInfo = () => {
  const validation = validateTestnetConfig();
  
  return {
    network: TESTNET_CONFIG.network,
    rpcUrl: TESTNET_CONFIG.rpcUrl,
    horizonUrl: TESTNET_CONFIG.horizonUrl,
    networkPassphrase: TESTNET_CONFIG.networkPassphrase,
    hasSecretKey: TESTNET_CONFIG.secretKey !== '11111111111112y2i8sPxC9dy82iv5KoqhPmXZk93Dxph81vsnKDGEu7gfr9BRPo8ucdcWWPrwTjgLfBZ5wqKxhbLDnheeQAJ66x5fDFLQoq',
    validation
  };
};

// 🔧 FUNCIÓN PARA ACTUALIZAR SECRET KEY
export const updateSecretKey = (newSecretKey) => {
  if (newSecretKey && newSecretKey.length > 0) {
    TESTNET_CONFIG.secretKey = newSecretKey;
    return { success: true, message: '✅ Secret key actualizada' };
  } else {
    return { success: false, message: '❌ Secret key inválida' };
  }
};

// 🌐 FUNCIÓN PARA OBTENER CONFIGURACIÓN COMPLETA
export const getCompleteTestnetConfig = () => {
  return {
    ...TESTNET_CONFIG,
    validation: validateTestnetConfig()
  };
};

