import React from 'react';
import { useOracle } from '../../contexts/OracleContext';
import { TrendingUp, TrendingDown, AlertCircle, ExternalLink } from 'lucide-react';

const ExchangeRateDisplay = ({ compact = false, showTitle = true }) => {
  const { 
    officialRate, 
    parallelRate, 
    lastUpdated, 
    isLoading, 
    error,
    refreshRates 
  } = useOracle();

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRateChange = (current, previous) => {
    if (!current || !previous) return null;
    const change = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(change).toFixed(2),
      direction: change > 0 ? 'up' : 'down',
      positive: change > 0
    };
  };

  const renderRateCard = (title, rate, subtitle, icon, color, change = null) => (
    <div className={`bg-white rounded-lg shadow-sm p-4 ${compact ? 'p-3' : 'p-4'}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-lg ${color}`}>
            {icon}
          </div>
          <div>
            <h4 className={`font-medium text-gray-900 ${compact ? 'text-sm' : 'text-base'}`}>
              {title}
            </h4>
            {subtitle && (
              <p className={`text-gray-500 ${compact ? 'text-xs' : 'text-sm'}`}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
        
        {change && (
          <div className={`flex items-center space-x-1 text-xs ${
            change.positive ? 'text-green-600' : 'text-red-600'
          }`}>
            {change.direction === 'up' ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{change.value}%</span>
          </div>
        )}
      </div>
      
      <div className="text-right">
        <p className={`font-bold text-gray-900 ${compact ? 'text-lg' : 'text-2xl'}`}>
          {rate ? `Bs. ${rate.toFixed(2)}` : 'N/A'}
        </p>
        {rate && (
          <p className={`text-gray-500 ${compact ? 'text-xs' : 'text-sm'}`}>
            ≈ $1.00 USD
          </p>
        )}
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 text-red-800">
          <AlertCircle className="w-5 h-5" />
          <div>
            <p className="font-medium">Error al cargar tipos de cambio</p>
            <p className="text-sm">Usando valores de respaldo</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {showTitle && (
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Tipos de Cambio USD/BOB</h3>
          <button
            onClick={refreshRates}
            className="text-sm text-stellar-600 hover:text-stellar-700 transition-colors"
          >
            Actualizar
          </button>
        </div>
      )}

      <div className={`grid ${compact ? 'grid-cols-2 gap-3' : 'grid-cols-1 md:grid-cols-2 gap-4'}`}>
        {renderRateCard(
          'Oficial',
          officialRate,
          'Banco Central',
          <TrendingUp className="w-4 h-4 text-blue-600" />,
          'bg-blue-100',
          getRateChange(officialRate, 6.96) // Valor de referencia
        )}
        
        {renderRateCard(
          'Paralelo',
          parallelRate,
          'BolivianBlue',
          <TrendingDown className="w-4 h-4 text-green-600" />,
          'bg-green-100',
          getRateChange(parallelRate, 7.85) // Valor de referencia
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Última actualización: {formatDate(lastUpdated)}</span>
        
        <div className="flex items-center space-x-2">
          <span>Fuentes:</span>
          <a
            href="https://dolarapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stellar-600 hover:text-stellar-700 flex items-center space-x-1"
          >
            <span>DolarApi</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span>•</span>
          <a
            href="https://bolivianblue.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stellar-600 hover:text-stellar-700 flex items-center space-x-1"
          >
            <span>BolivianBlue</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {!parallelRate && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <div className="flex items-center space-x-2 text-yellow-800">
            <AlertCircle className="w-4 h-4" />
            <p className="text-sm">
              No se pudo obtener el tipo de cambio paralelo. 
              <a
                href="https://bolivianblue.com"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 underline hover:text-yellow-900"
              >
                Consulta directamente en BolivianBlue
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExchangeRateDisplay;
