// Configuración del contrato de transporte
export const CONTRACT_CONFIG = {
  // ID del contrato desplegado en testnet
  CONTRACT_ID: "CAVEUW56FPSLPRU4MQXV2JLK5UKEH2H2IZBEKPJFWSCWFWID6565SIY2",
  
  // Red de Stellar
  NETWORK: "testnet",
  
  // URLs de la red
  NETWORK_URLS: {
    testnet: "https://soroban-testnet.stellar.org",
    mainnet: "https://soroban-mainnet.stellar.org"
  },
  
  // Configuración del contrato
  CONTRACT: {
    name: "Transport Contract",
    version: "1.0.0",
    admin: "GBGM23CZ7QJWQNX7KGDDVWU7EZEQRPRG6DEN7IZUYBA3ZMNH6K2EHJ7A",
    paymentToken: "GBVWL3FSRSTL2RB74QJ7MJ7MKV4GUHJU7YJ6OFWECXL4FHJP5Y5ZDZTI",
    nftContract: "GBBBKGCDBXDJWVLNJNQYIIDU3CBIGHKZ6J6VMGYHBVXVLDNHLV57GNWZ"
  },
  
  // Configuración de recompensas
  REWARDS: {
    viajesRequired: 5,
    active: true
  },
  
  // Funciones disponibles del contrato
  FUNCTIONS: {
    // Funciones de administración
    admin: [
      "initialize",
      "get_admin", 
      "update_reward_config"
    ],
    
    // Funciones de choferes
    chofer: [
      "registrar_chofer",
      "get_chofer_wallet"
    ],
    
    // Funciones de pagos
    payment: [
      "pagar_viaje",
      "get_viajes_pasajero"
    ],
    
    // Funciones de recompensas
    rewards: [
      "get_reward_config",
      "mint_reward_nft"
    ]
  },
  
  // Configuración de la aplicación
  APP: {
    name: "Transport App",
    description: "Sistema de transporte inteligente con pagos NFC",
    version: "1.0.0",
    author: "Transport Team"
  },
  
  // Configuración de pagos NFC
  NFC: {
    enabled: true,
    supportedTypes: ["NDEF", "ISO14443"],
    timeout: 10000, // 10 segundos
    retryAttempts: 3
  },
  
  // Configuración de la interfaz
  UI: {
    theme: {
      primary: "#2563eb",
      secondary: "#7c3aed", 
      success: "#059669",
      warning: "#d97706",
      error: "#dc2626",
      background: "#ffffff",
      surface: "#f8fafc",
      text: "#1e293b"
    },
    breakpoints: {
      mobile: "768px",
      tablet: "1024px",
      desktop: "1280px"
    }
  }
};

// Función para obtener la URL de la red actual
export const getNetworkUrl = () => {
  return CONTRACT_CONFIG.NETWORK_URLS[CONTRACT_CONFIG.NETWORK];
};

// Función para obtener la configuración del contrato
export const getContractConfig = () => {
  return CONTRACT_CONFIG;
};

// Función para validar si estamos en testnet
export const isTestnet = () => {
  return CONTRACT_CONFIG.NETWORK === "testnet";
};

// Función para obtener el explorer del contrato
export const getContractExplorerUrl = () => {
  const network = CONTRACT_CONFIG.NETWORK;
  const contractId = CONTRACT_CONFIG.CONTRACT_ID;
  
  if (network === "testnet") {
    return `https://stellar.expert/explorer/testnet/contract/${contractId}`;
  }
  
  return `https://stellar.expert/explorer/public/contract/${contractId}`;
};

export default CONTRACT_CONFIG;
