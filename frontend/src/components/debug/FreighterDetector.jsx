import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

const FreighterDetector = () => {
  const [detectionResults, setDetectionResults] = useState({});
  const [isChecking, setIsChecking] = useState(false);

  const checkFreighter = () => {
    setIsChecking(true);
    
    const results = {
      timestamp: new Date().toISOString(),
      window: typeof window !== 'undefined',
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'N/A',
      freighterApi: !!window?.freighterApi,
      freighter: !!window?.freighter,
      stellar: !!window?.stellar,
      extensions: []
    };

    // Verificar extensiones instaladas
    if (typeof window !== 'undefined') {
      try {
        // Verificar si hay algún objeto relacionado con Stellar
        const allKeys = Object.keys(window);
        results.extensions = allKeys.filter(key => 
          key.toLowerCase().includes('stellar') || 
          key.toLowerCase().includes('freighter') ||
          key.toLowerCase().includes('wallet')
        );
      } catch (err) {
        results.extensions = ['Error al verificar extensiones'];
      }
    }

    setDetectionResults(results);
    setIsChecking(false);
  };

  useEffect(() => {
    checkFreighter();
  }, []);

  const getStatusIcon = (status) => {
    if (status) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
    return <XCircle className="w-5 h-5 text-red-600" />;
  };

  const getStatusText = (status) => {
    return status ? '✅ Disponible' : '❌ No disponible';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Detector de Freighter</h3>
        <button
          onClick={checkFreighter}
          disabled={isChecking}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isChecking ? 'animate-spin' : ''}`} />
          <span>{isChecking ? 'Verificando...' : 'Verificar'}</span>
        </button>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            {getStatusIcon(detectionResults.window)}
            <div>
              <p className="font-medium">Window Object</p>
              <p className="text-sm text-gray-600">{getStatusText(detectionResults.window)}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {getStatusIcon(detectionResults.freighterApi)}
            <div>
              <p className="font-medium">window.freighterApi</p>
              <p className="text-sm text-gray-600">{getStatusText(detectionResults.freighterApi)}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {getStatusIcon(detectionResults.freighter)}
            <div>
              <p className="font-medium">window.freighter</p>
              <p className="text-sm text-gray-600">{getStatusText(detectionResults.freighter)}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {getStatusIcon(detectionResults.stellar)}
            <div>
              <p className="font-medium">window.stellar</p>
              <p className="text-sm text-gray-600">{getStatusText(detectionResults.stellar)}</p>
            </div>
          </div>
        </div>

        {detectionResults.userAgent && (
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="font-medium text-gray-900 mb-2">User Agent:</p>
            <p className="text-sm text-gray-600 font-mono break-all">{detectionResults.userAgent}</p>
          </div>
        )}

        {detectionResults.extensions && detectionResults.extensions.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="font-medium text-gray-900 mb-2">Extensiones Relacionadas Detectadas:</p>
            <ul className="text-sm text-gray-600 space-y-1">
              {detectionResults.extensions.map((ext, index) => (
                <li key={index} className="font-mono">• {ext}</li>
              ))}
            </ul>
          </div>
        )}

        {detectionResults.timestamp && (
          <div className="text-xs text-gray-500 text-center">
            Última verificación: {new Date(detectionResults.timestamp).toLocaleString()}
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium">Si Freighter no se detecta:</p>
            <ol className="list-decimal list-inside mt-2 space-y-1">
              <li>Asegúrate de que Freighter esté instalado desde <a href="https://freighter.app" target="_blank" rel="noopener noreferrer" className="underline">freighter.app</a></li>
              <li>Habilita la extensión en tu navegador</li>
              <li>Refresca esta página después de instalar</li>
              <li>Verifica que la extensión esté activa</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreighterDetector;
