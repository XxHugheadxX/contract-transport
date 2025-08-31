import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOracle } from '../../contexts/OracleContext';
import { Wallet, Car, User, AlertCircle, CheckCircle, Loader2, Info, Play } from 'lucide-react';
import FreighterDetector from '../debug/FreighterDetector';

const ConnectWallet = () => {
  const navigate = useNavigate();
  const { 
    isConnected, 
    wallet, 
    user, 
    connectWallet, 
    disconnectWallet, 
    isLoading, 
    error,
    isDemoMode,
    enableDemoMode,
    disableDemoMode
  } = useAuth();
  const { exchangeRates } = useOracle();

  const [isConnecting, setIsConnecting] = useState(false);
  const [debugInfo, setDebugInfo] = useState({});

  // Verificar estado de Freighter al cargar
  useEffect(() => {
    checkFreighterStatus();
  }, []);

  const checkFreighterStatus = () => {
    const info = {
      isWindow: typeof window !== 'undefined',
      hasFreighter: typeof window !== 'undefined' && !!window.freighterApi,
      freighterType: typeof window !== 'undefined' && window.freighterApi ? typeof window.freighterApi : 'undefined',
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'undefined'
    };
    setDebugInfo(info);
  };

  const handleConnectWallet = async () => {
    try {
      setIsConnecting(true);
      console.log('Intentando conectar wallet...');
      console.log('Debug info:', debugInfo);
      
      await connectWallet();
      console.log('Wallet conectada exitosamente');
    } catch (err) {
      console.error('Error al conectar wallet:', err);
      // Mostrar error más detallado
      alert(`Error al conectar: ${err.message}\n\nDebug: ${JSON.stringify(debugInfo, null, 2)}`);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDemoMode = () => {
    enableDemoMode();
  };

  const handleDisconnect = async () => {
    try {
      if (isDemoMode) {
        disableDemoMode();
      } else {
        await disconnectWallet();
      }
    } catch (err) {
      console.error('Error al desconectar:', err);
    }
  };

  const handleContinue = () => {
    if (user) {
      // Redirigir según el rol
      if (user.role === 'cliente') {
        navigate('/client');
      } else if (user.role === 'chofer') {
        navigate('/driver');
      }
    } else {
      // Ir al registro
      navigate('/register');
    }
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (isLoading || isConnecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stellar-50 to-stellar-100">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-stellar-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-stellar-800 mb-2">
            {isConnecting ? 'Conectando Wallet...' : 'Cargando...'}
          </h2>
          <p className="text-stellar-600">
            {isConnecting ? 'Por favor confirma en Freighter' : 'Inicializando aplicación'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stellar-50 to-stellar-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-stellar-600 rounded-full mb-6">
            <Car className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-stellar-900 mb-4">
            Transport dApp
          </h1>
          <p className="text-xl text-stellar-700 max-w-2xl mx-auto">
            Sistema de transporte descentralizado con pagos en Stellar
          </p>
        </div>

        {/* Estado de la Wallet */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Estado de la Wallet</h2>
            <div className={`px-4 py-2 rounded-full text-sm font-medium ${
              isConnected 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {isDemoMode ? 'Modo Demo' : isConnected ? 'Conectada' : 'Desconectada'}
            </div>
          </div>

          {isConnected && wallet ? (
            <div className="space-y-4">
              {isDemoMode && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Play className="w-5 h-5 text-blue-600" />
                    <span className="text-blue-800 font-medium">Modo Demo Activado</span>
                  </div>
                  <p className="text-blue-700 text-sm mt-1">
                    Estás usando la aplicación en modo demostración. Todos los datos son simulados.
                  </p>
                </div>
              )}

              <div className="flex items-center space-x-3">
                <Wallet className="w-5 h-5 text-stellar-600" />
                <span className="text-gray-600">Dirección:</span>
                <span className="font-mono text-gray-900 bg-gray-100 px-3 py-1 rounded">
                  {formatAddress(wallet.publicKey)}
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-600">Red:</span>
                <span className="font-medium text-gray-900">{wallet.network}</span>
              </div>

              {user && (
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-600">Usuario:</span>
                  <span className="font-medium text-gray-900">{user.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.role === 'cliente' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    {user.role === 'cliente' ? 'Cliente' : 'Chofer'}
                  </span>
                </div>
              )}

              <div className="flex space-x-4 pt-4">
                <button
                  onClick={handleDisconnect}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  {isDemoMode ? 'Salir Demo' : 'Desconectar'}
                </button>
                
                {user && (
                  <button
                    onClick={handleContinue}
                    className="px-6 py-2 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors"
                  >
                    Continuar
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Wallet className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Conecta tu Wallet
              </h3>
              <p className="text-gray-600 mb-6">
                Necesitas conectar Freighter para usar la aplicación
              </p>
              
              <div className="space-y-4">
                <button
                  onClick={handleConnectWallet}
                  disabled={isConnecting}
                  className="w-full px-8 py-3 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isConnecting ? 'Conectando...' : 'Conectar con Freighter'}
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">O</span>
                  </div>
                </div>

                <button
                  onClick={handleDemoMode}
                  className="w-full px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Play className="w-5 h-5" />
                    <span>Probar en Modo Demo</span>
                  </div>
                </button>

                <p className="text-sm text-gray-500 mt-2">
                  El modo demo te permite probar todas las funcionalidades sin conectar wallet
                </p>
              </div>
              
              <div className="mt-6 text-sm text-gray-500">
                <p>¿No tienes Freighter?</p>
                <a 
                  href="https://www.freighter.app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-stellar-600 hover:text-stellar-700 underline"
                >
                  Instálalo aquí
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Detector de Freighter */}
        <FreighterDetector />

        {/* Tipos de Cambio */}
        {exchangeRates && exchangeRates.official && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tipos de Cambio USD/BOB</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-green-800 mb-3">Oficial</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-green-700">Compra:</span>
                    <span className="font-mono font-bold text-green-900">
                      Bs. {exchangeRates.official.buy}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-green-700">Venta:</span>
                    <span className="font-mono font-bold text-green-900">
                      Bs. {exchangeRates.official.sell}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-green-600 mt-3">
                  Fuente: {exchangeRates.official.source}
                </p>
              </div>

              {exchangeRates.parallel && (
                <div className="bg-orange-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-orange-800 mb-3">Paralelo</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-orange-700">Compra:</span>
                      <span className="font-mono font-bold text-orange-900">
                        Bs. {exchangeRates.parallel.buy}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-orange-700">Venta:</span>
                      <span className="font-mono font-bold text-orange-900">
                        Bs. {exchangeRates.parallel.sell}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-orange-600 mt-3">
                    Fuente: {exchangeRates.parallel.source}
                  </p>
                </div>
              )}
            </div>

            {exchangeRates.lastUpdate && (
              <p className="text-sm text-gray-500 text-center mt-4">
                Última actualización: {new Date(exchangeRates.lastUpdate).toLocaleString('es-BO')}
              </p>
            )}
          </div>
        )}

        {/* Mensaje de Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <div>
                <h3 className="text-lg font-medium text-red-800">Error</h3>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Información de Testnet */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-3">
            <AlertCircle className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-medium text-blue-800">Modo Testnet</h3>
          </div>
          <p className="text-blue-700 mb-3">
            Esta aplicación está configurada para funcionar en la red de pruebas de Stellar.
            No se usarán fondos reales.
          </p>
          <div className="text-sm text-blue-600">
            <p>• Para obtener fondos de prueba: <a href="https://laboratory.stellar.org/#account-creator?network=testnet" target="_blank" rel="noopener noreferrer" className="underline">Stellar Laboratory</a></p>
            <p>• Red: TESTNET</p>
            <p>• Contrato: Desplegado en testnet</p>
            <p>• <strong>Modo Demo:</strong> Prueba la app sin conectar wallet</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectWallet;
