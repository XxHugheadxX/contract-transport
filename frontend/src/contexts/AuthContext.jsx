import React, { createContext, useContext, useState, useEffect } from 'react';
import { StellarSdk } from 'stellar-sdk';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [network, setNetwork] = useState('testnet');
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Verificar si Freighter está disponible
  const isFreighterAvailable = () => {
    // Verificar múltiples formas de detectar Freighter
    const freighterApi = window?.freighterApi;
    const freighter = window?.freighter;
    const stellar = window?.stellar;
    
    const available = typeof window !== 'undefined' && (freighterApi || freighter || stellar);
    
    console.log('=== DETECCIÓN DE FREIGHTER ===');
    console.log('Window disponible:', typeof window !== 'undefined');
    console.log('window.freighterApi:', !!freighterApi);
    console.log('window.freighter:', !!freighter);
    console.log('window.stellar:', !!stellar);
    console.log('Freighter disponible:', available);
    
    if (freighterApi) {
      console.log('Freighter API detectado:', freighterApi);
      console.log('Métodos disponibles:', Object.keys(freighterApi));
    }
    
    if (freighter) {
      console.log('Freighter detectado:', freighter);
      console.log('Métodos disponibles:', Object.keys(freighter));
    }
    
    if (stellar) {
      console.log('Stellar detectado:', stellar);
      console.log('Métodos disponibles:', Object.keys(stellar));
    }
    
    return available;
  };

  // Activar modo demo
  const enableDemoMode = () => {
    setIsDemoMode(true);
    setIsConnected(true);
    setError(null);
    
    // Crear wallet demo
    const demoWallet = {
      publicKey: 'GDEMO1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      account: {
        publicKey: 'GDEMO1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        balance: '1000.0000000',
        sequence: '123456789'
      },
      network: 'TESTNET'
    };
    
    setWallet(demoWallet);
    
    // Verificar si hay usuario demo guardado
    const demoUser = localStorage.getItem('demo_user');
    if (demoUser) {
      try {
        setUser(JSON.parse(demoUser));
      } catch (err) {
        console.error('Error al cargar usuario demo:', err);
      }
    }
    
    console.log('Modo demo activado');
  };

  // Desactivar modo demo
  const disableDemoMode = () => {
    setIsDemoMode(false);
    setIsConnected(false);
    setWallet(null);
    setUser(null);
    localStorage.removeItem('demo_user');
    console.log('Modo demo desactivado');
  };

  // Conectar wallet (real o demo)
  const connectWallet = async () => {
    try {
      setIsLoading(true);
      setError(null);
      console.log('Iniciando conexión de wallet...');

      // Si está en modo demo, no intentar conectar Freighter
      if (isDemoMode) {
        console.log('Ya en modo demo');
        return wallet;
      }

      if (!isFreighterAvailable()) {
        throw new Error('Freighter no está instalado o no se detecta. Por favor:\n1. Instala Freighter desde freighter.app\n2. Refresca la página después de instalar\n3. Asegúrate de que la extensión esté habilitada');
      }

      // Determinar qué API usar
      const api = window.freighterApi || window.freighter || window.stellar;
      console.log('Usando API:', api);

      console.log('Freighter detectado, verificando conexión...');

      // Verificar si ya está conectado
      try {
        const isConnected = await api.isConnected();
        console.log('Estado de conexión actual:', isConnected);
        if (isConnected) {
          console.log('Ya conectado, desconectando primero...');
          await disconnectWallet();
        }
      } catch (err) {
        console.log('Error al verificar conexión:', err);
        // Continuar intentando conectar
      }

      console.log('Solicitando conexión...');
      // Solicitar conexión
      const publicKey = await api.connect();
      console.log('Clave pública obtenida:', publicKey);
      
      console.log('Cambiando a testnet...');
      // Cambiar a testnet
      try {
        await api.setNetwork('TESTNET');
      } catch (err) {
        console.log('No se pudo cambiar a testnet, continuando...');
      }
      
      console.log('Obteniendo información de cuenta...');
      // Obtener información de la cuenta
      let account;
      try {
        account = await api.getAccountInfo();
      } catch (err) {
        console.log('No se pudo obtener info de cuenta, usando datos básicos');
        account = { publicKey };
      }
      console.log('Información de cuenta:', account);
      
      const walletData = {
        publicKey,
        account,
        network: 'TESTNET'
      };

      console.log('Wallet data:', walletData);
      setWallet(walletData);
      setIsConnected(true);
      
      // Verificar si el usuario ya está registrado
      await checkUserRegistration(publicKey);
      
      return walletData;
    } catch (err) {
      console.error('Error completo al conectar wallet:', err);
      console.error('Stack trace:', err.stack);
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Desconectar wallet
  const disconnectWallet = async () => {
    try {
      if (isDemoMode) {
        disableDemoMode();
        return;
      }

      if (isFreighterAvailable()) {
        const api = window.freighterApi || window.freighter || window.stellar;
        if (api && api.disconnect) {
          await api.disconnect();
        }
      }
      setWallet(null);
      setUser(null);
      setIsConnected(false);
      setError(null);
    } catch (err) {
      console.error('Error al desconectar:', err);
    }
  };

  // Verificar si el usuario está registrado
  const checkUserRegistration = async (publicKey) => {
    try {
      // Aquí puedes hacer una llamada a tu contrato para verificar si el usuario está registrado
      // Por ahora, simulamos que no está registrado
      if (!isDemoMode) {
        setUser(null);
      }
    } catch (err) {
      console.error('Error al verificar registro:', err);
    }
  };

  // Registrar usuario
  const registerUser = async (userData) => {
    try {
      setIsLoading(true);
      setError(null);

      if (!isConnected || !wallet) {
        throw new Error('Debes conectar tu wallet primero');
      }

      // Validar datos del usuario
      if (!userData.name || !userData.role || !userData.phone) {
        throw new Error('Todos los campos son obligatorios');
      }

      // Crear objeto de usuario
      const newUser = {
        id: wallet.publicKey,
        publicKey: wallet.publicKey,
        name: userData.name,
        role: userData.role, // 'cliente' o 'chofer'
        phone: userData.phone,
        email: userData.email || '',
        createdAt: new Date().toISOString(),
        isActive: true,
        // Datos específicos por rol
        ...(userData.role === 'chofer' && {
          vehicleInfo: userData.vehicleInfo || {},
          licenseNumber: userData.licenseNumber || '',
          rating: 0,
          totalTrips: 0,
          totalEarnings: 0
        }),
        ...(userData.role === 'cliente' && {
          totalTrips: 0,
          totalSpent: 0,
          rating: 0
        })
      };

      // Aquí puedes hacer la llamada a tu contrato para registrar al usuario
      // Por ahora, simulamos el registro exitoso
      
      setUser(newUser);
      
      // Guardar en localStorage para persistencia
      if (isDemoMode) {
        localStorage.setItem('demo_user', JSON.stringify(newUser));
      } else {
        localStorage.setItem('transport_user', JSON.stringify(newUser));
      }
      
      return newUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Actualizar perfil del usuario
  const updateProfile = async (updates) => {
    try {
      if (!user) {
        throw new Error('No hay usuario conectado');
      }

      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      
      // Guardar en localStorage
      if (isDemoMode) {
        localStorage.setItem('demo_user', JSON.stringify(updatedUser));
      } else {
        localStorage.setItem('transport_user', JSON.stringify(updatedUser));
      }
      
      return updatedUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Verificar conexión al cargar la app
  useEffect(() => {
    const checkConnection = async () => {
      try {
        // Verificar si hay modo demo activo
        const demoUser = localStorage.getItem('demo_user');
        if (demoUser) {
          console.log('Usuario demo encontrado, activando modo demo');
          enableDemoMode();
          return;
        }

        if (isFreighterAvailable()) {
          const api = window.freighterApi || window.freighter || window.stellar;
          const isConnected = await api.isConnected();
          if (isConnected) {
            const publicKey = await api.getPublicKey();
            let account;
            try {
              account = await api.getAccountInfo();
            } catch (err) {
              account = { publicKey };
            }
            
            setWallet({
              publicKey,
              account,
              network: 'TESTNET'
            });
            setIsConnected(true);
            
            // Verificar usuario registrado
            await checkUserRegistration(publicKey);
          }
        }
      } catch (err) {
        console.error('Error al verificar conexión:', err);
      }
    };

    checkConnection();
  }, []);

  // Cargar usuario desde localStorage
  useEffect(() => {
    if (isDemoMode) {
      const savedUser = localStorage.getItem('demo_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (err) {
          console.error('Error al cargar usuario demo:', err);
          localStorage.removeItem('demo_user');
        }
      }
    } else {
      const savedUser = localStorage.getItem('transport_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (err) {
          console.error('Error al cargar usuario:', err);
          localStorage.removeItem('transport_user');
        }
      }
    }
  }, [isDemoMode]);

  // Escuchar cambios en la conexión de Freighter
  useEffect(() => {
    if (isDemoMode) return; // No escuchar eventos en modo demo

    if (isFreighterAvailable()) {
      const handleAccountChange = () => {
        // Reconectar si la cuenta cambió
        connectWallet();
      };

      const handleNetworkChange = () => {
        // Actualizar red si cambió
        window.freighterApi.getNetwork().then(setNetwork);
      };

      // Suscribirse a eventos (si están disponibles)
      if (window.freighterApi.on) {
        window.freighterApi.on('accountChanged', handleAccountChange);
        window.freighterApi.on('networkChanged', handleNetworkChange);
      }

      return () => {
        if (window.freighterApi.off) {
          window.freighterApi.off('accountChanged', handleAccountChange);
          window.freighterApi.off('networkChanged', handleNetworkChange);
        }
      };
    }
  }, [isDemoMode]);

  const value = {
    user,
    wallet,
    isConnected,
    isLoading,
    error,
    network,
    isDemoMode,
    connectWallet,
    disconnectWallet,
    registerUser,
    updateProfile,
    isFreighterAvailable,
    enableDemoMode,
    disableDemoMode
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

