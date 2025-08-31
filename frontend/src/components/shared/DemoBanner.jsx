import React from 'react';
import { Play, Info } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const DemoBanner = () => {
  const { isDemoMode } = useAuth();
  
  if (!isDemoMode) return null;

  return (
    <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Play className="w-5 h-5" />
          <div>
            <span className="font-semibold">Modo Demo Activado</span>
            <span className="text-green-100 text-sm ml-2">
              • Todos los datos son simulados • No se requieren transacciones reales
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-green-100">
          <Info className="w-4 h-4" />
          <span className="text-sm">Para uso real, conecta tu wallet Freighter</span>
        </div>
      </div>
    </div>
  );
};

export default DemoBanner;
