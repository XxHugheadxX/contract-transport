import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const OracleContext = createContext();

export const useOracle = () => {
  const context = useContext(OracleContext);
  if (!context) {
    throw new Error('useOracle debe ser usado dentro de un OracleProvider');
  }
  return context;
};

export const OracleProvider = ({ children }) => {
  const [exchangeRates, setExchangeRates] = useState({
    official: null,
    parallel: null,
    lastUpdate: null,
    isLoading: false,
    error: null
  });

  // API endpoints
  const API_ENDPOINTS = {
    dolarApi: 'https://dolarapi.com/v1/dolares',
    bolivianBlue: 'https://bolivianblue.com/api/v1/rates', // Fallback
    backup: 'https://api.exchangerate-api.com/v4/latest/USD' // Backup adicional
  };

  // Obtener tipo de cambio oficial desde DolarApi
  const fetchOfficialRate = async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.dolarApi);
      
      // Buscar el tipo de cambio oficial (Bolivia)
      const boliviaRate = response.data.find(rate => 
        rate.nombre === 'Oficial' || 
        rate.nombre === 'Bolivia' ||
        rate.nombre === 'BCB'
      );

      if (boliviaRate) {
        return {
          buy: parseFloat(boliviaRate.compra),
          sell: parseFloat(boliviaRate.venta),
          source: 'DolarApi',
          timestamp: new Date().toISOString()
        };
      }

      // Si no encuentra Bolivia, usar el promedio de Sudamérica
      const southAmericaRates = response.data.filter(rate => 
        ['Argentina', 'Chile', 'Perú', 'Colombia'].includes(rate.nombre)
      );

      if (southAmericaRates.length > 0) {
        const avgBuy = southAmericaRates.reduce((sum, rate) => sum + parseFloat(rate.compra), 0) / southAmericaRates.length;
        const avgSell = southAmericaRates.reduce((sum, rate) => sum + parseFloat(rate.venta), 0) / southAmericaRates.length;
        
        return {
          buy: avgBuy,
          sell: avgSell,
          source: 'DolarApi (Promedio Sudamérica)',
          timestamp: new Date().toISOString()
        };
      }

      return null;
    } catch (error) {
      console.error('Error al obtener tipo oficial:', error);
      return null;
    }
  };

  // Obtener tipo de cambio paralelo
  const fetchParallelRate = async () => {
    try {
      // Intentar obtener desde BolivianBlue
      const response = await axios.get(API_ENDPOINTS.bolivianBlue, {
        timeout: 5000
      });

      if (response.data && response.data.parallel) {
        return {
          buy: parseFloat(response.data.parallel.buy),
          sell: parseFloat(response.data.parallel.sell),
          source: 'BolivianBlue',
          timestamp: new Date().toISOString()
        };
      }

      return null;
    } catch (error) {
      console.error('Error al obtener tipo paralelo:', error);
      return null;
    }
  };

  // Obtener tipo de cambio desde API de respaldo
  const fetchBackupRate = async () => {
    try {
      const response = await axios.get(API_ENDPOINTS.backup);
      
      if (response.data && response.data.rates && response.data.rates.BOB) {
        const rate = response.data.rates.BOB;
        return {
          buy: rate,
          sell: rate,
          source: 'ExchangeRate-API',
          timestamp: new Date().toISOString()
        };
      }

      return null;
    } catch (error) {
      console.error('Error al obtener tipo de respaldo:', error);
      return null;
    }
  };

  // Obtener todos los tipos de cambio
  const fetchExchangeRates = async () => {
    try {
      setExchangeRates(prev => ({ ...prev, isLoading: true, error: null }));

      // Obtener tipo oficial
      let officialRate = await fetchOfficialRate();
      
      // Si no se pudo obtener, usar respaldo
      if (!officialRate) {
        officialRate = await fetchBackupRate();
      }

      // Obtener tipo paralelo
      let parallelRate = await fetchParallelRate();

      // Si no hay tipo paralelo, estimar basado en el oficial
      if (!parallelRate && officialRate) {
        // Estimación: paralelo suele ser 10-20% más alto
        const markup = 1.15; // 15% más alto
        parallelRate = {
          buy: officialRate.buy * markup,
          sell: officialRate.sell * markup,
          source: 'Estimado (15% sobre oficial)',
          timestamp: new Date().toISOString()
        };
      }

      const newRates = {
        official: officialRate,
        parallel: parallelRate,
        lastUpdate: new Date().toISOString(),
        isLoading: false,
        error: null
      };

      setExchangeRates(newRates);

      // Guardar en localStorage para persistencia
      localStorage.setItem('transport_exchange_rates', JSON.stringify(newRates));

      return newRates;
    } catch (error) {
      console.error('Error al obtener tipos de cambio:', error);
      
      const errorState = {
        ...exchangeRates,
        isLoading: false,
        error: 'Error al obtener tipos de cambio. Usando datos almacenados.'
      };

      setExchangeRates(errorState);
      throw error;
    }
  };

  // Calcular diferencia entre oficial y paralelo
  const getRateDifference = () => {
    if (!exchangeRates.official || !exchangeRates.parallel) return null;

    const officialAvg = (exchangeRates.official.buy + exchangeRates.official.sell) / 2;
    const parallelAvg = (exchangeRates.parallel.buy + exchangeRates.parallel.sell) / 2;
    
    const difference = parallelAvg - officialAvg;
    const percentage = (difference / officialAvg) * 100;

    return {
      difference: difference.toFixed(2),
      percentage: percentage.toFixed(1),
      isPositive: difference > 0
    };
  };

  // Convertir USD a BOB
  const convertUSDToBOB = (usdAmount, useParallel = false) => {
    if (!exchangeRates.official) return null;

    const rate = useParallel && exchangeRates.parallel 
      ? exchangeRates.parallel.sell 
      : exchangeRates.official.sell;

    return (usdAmount * rate).toFixed(2);
  };

  // Convertir BOB a USD
  const convertBOBToUSD = (bobAmount, useParallel = false) => {
    if (!exchangeRates.official) return null;

    const rate = useParallel && exchangeRates.parallel 
      ? exchangeRates.parallel.buy 
      : exchangeRates.official.buy;

    return (bobAmount / rate).toFixed(2);
  };

  // Formatear precio en BOB
  const formatBOBPrice = (price, useParallel = false) => {
    const bobPrice = convertUSDToBOB(price, useParallel);
    if (!bobPrice) return 'Precio no disponible';
    
    return `Bs. ${bobPrice}`;
  };

  // Cargar tipos de cambio al inicializar
  useEffect(() => {
    // Cargar desde localStorage si existe
    const savedRates = localStorage.getItem('transport_exchange_rates');
    if (savedRates) {
      try {
        const parsedRates = JSON.parse(savedRates);
        setExchangeRates(parsedRates);
      } catch (error) {
        console.error('Error al cargar tipos de cambio guardados:', error);
      }
    }

    // Obtener tipos de cambio actualizados
    fetchExchangeRates();

    // Actualizar cada 30 minutos
    const interval = setInterval(fetchExchangeRates, 30 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const value = {
    exchangeRates,
    fetchExchangeRates,
    getRateDifference,
    convertUSDToBOB,
    convertBOBToUSD,
    formatBOBPrice
  };

  return (
    <OracleContext.Provider value={value}>
      {children}
    </OracleContext.Provider>
  );
};
