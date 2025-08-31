// 🔐 COMPONENTE DE CONFIGURACIÓN DEL WALLET
// Permite al usuario configurar su secret key de testnet

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaWallet, 
  FaKey, 
  FaNetworkWired, 
  FaCheckCircle, 
  FaExclamationTriangle,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa';
import { updateSecretKey, getTestnetInfo, validateTestnetConfig } from '../config/testnet';
import walletService from '../services/walletService';

const WalletConfigContainer = styled.div`
  background: var(--white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  max-width: 600px;
  margin: 0 auto;
`;

const ConfigHeader = styled.div`
  text-align: center;
  margin-bottom: var(--spacing-6);
`;

const ConfigTitle = styled.h2`
  font-family: var(--font-family-accent);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--spacing-2);
`;

const ConfigSubtitle = styled.p`
  color: var(--gray-600);
  font-size: var(--font-size-base);
`;

const ConfigForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

const FormLabel = styled.label`
  font-weight: var(--font-weight-semibold);
  color: var(--gray-700);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

const FormInput = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const Input = styled.input`
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  border: 2px solid var(--gray-300);
  border-radius: var(--border-radius-lg);
  font-size: var(--font-size-base);
  font-family: var(--font-family-mono);
  transition: all var(--transition-normal);
  
  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
  
  &.error {
    border-color: var(--error);
  }
  
  &.success {
    border-color: var(--success);
  }
`;

const ToggleButton = styled.button`
  position: absolute;
  right: var(--spacing-3);
  background: none;
  border: none;
  color: var(--gray-500);
  cursor: pointer;
  padding: var(--spacing-1);
  border-radius: var(--border-radius-sm);
  transition: color var(--transition-normal);
  
  &:hover {
    color: var(--primary);
  }
`;

const ConfigButton = styled(motion.button)`
  background: var(--gradient-primary);
  color: white;
  border: none;
  padding: var(--spacing-3) var(--spacing-6);
  border-radius: var(--border-radius-lg);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all var(--transition-normal);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const StatusMessage = styled.div`
  padding: var(--spacing-3);
  border-radius: var(--border-radius-lg);
  font-weight: var(--font-weight-medium);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  
  &.success {
    background: rgba(16, 185, 129, 0.1);
    color: var(--success);
    border: 1px solid rgba(16, 185, 129, 0.2);
  }
  
  &.error {
    background: rgba(239, 68, 68, 0.1);
    color: var(--error);
    border: 1px solid rgba(239, 68, 68, 0.2);
  }
  
  &.warning {
    background: rgba(245, 158, 11, 0.1);
    color: var(--warning);
    border: 1px solid rgba(245, 158, 11, 0.2);
  }
`;

const NetworkInfo = styled.div`
  background: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-4);
  margin-top: var(--spacing-4);
`;

const NetworkTitle = styled.h3`
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--gray-800);
  margin-bottom: var(--spacing-3);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

const NetworkDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3);
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const NetworkItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
`;

const NetworkLabel = styled.span`
  font-size: var(--font-size-sm);
  color: var(--gray-600);
  font-weight: var(--font-weight-medium);
`;

const NetworkValue = styled.span`
  font-size: var(--font-size-sm);
  color: var(--gray-800);
  font-family: var(--font-family-mono);
  word-break: break-all;
`;

const WalletConfig = () => {
  const [secretKey, setSecretKey] = useState('');
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [status, setStatus] = useState(null);
  const [testnetInfo, setTestnetInfo] = useState(null);
  const [walletStatus, setWalletStatus] = useState(null);

  useEffect(() => {
    loadTestnetInfo();
  }, []);

  const loadTestnetInfo = () => {
    const info = getTestnetInfo();
    setTestnetInfo(info);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!secretKey.trim()) {
      setStatus({ type: 'error', message: '❌ Por favor, ingresa tu secret key de testnet' });
      return;
    }

    setIsConfiguring(true);
    setStatus(null);

    try {
      // Actualizar secret key en la configuración
      const updateResult = updateSecretKey(secretKey.trim());
      
      if (updateResult.success) {
        setStatus({ type: 'success', message: '✅ Secret key configurada correctamente' });
        
        // Intentar inicializar el wallet
        const walletResult = await walletService.initialize();
        
        if (walletResult.success) {
          setWalletStatus({
            type: 'success',
            message: `✅ Wallet conectado: ${walletResult.publicKey}`,
            publicKey: walletResult.publicKey,
            network: walletResult.network
          });
          
          // Limpiar formulario
          setSecretKey('');
        } else {
          setWalletStatus({
            type: 'error',
            message: `❌ Error al conectar wallet: ${walletResult.error}`
          });
        }
        
        // Recargar información de testnet
        loadTestnetInfo();
        
      } else {
        setStatus({ type: 'error', message: updateResult.message });
      }
      
    } catch (error) {
      setStatus({ type: 'error', message: `❌ Error: ${error.message}` });
    } finally {
      setIsConfiguring(false);
    }
  };

  const toggleSecretKeyVisibility = () => {
    setShowSecretKey(!showSecretKey);
  };

  const getInputClass = () => {
    if (status?.type === 'success') return 'success';
    if (status?.type === 'error') return 'error';
    return '';
  };

  return (
    <WalletConfigContainer>
      <ConfigHeader>
        <ConfigTitle>🔐 Configuración del Wallet</ConfigTitle>
        <ConfigSubtitle>
          Configura tu wallet de testnet para hacer pruebas reales en la red de Stellar
        </ConfigSubtitle>
      </ConfigHeader>

      <ConfigForm onSubmit={handleSubmit}>
        <FormGroup>
          <FormLabel>
            <FaKey />
            Secret Key de Testnet
          </FormLabel>
          <FormInput>
            <Input
              type={showSecretKey ? 'text' : 'password'}
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="S... (tu secret key de testnet)"
              className={getInputClass()}
              disabled={isConfiguring}
            />
            <ToggleButton
              type="button"
              onClick={toggleSecretKeyVisibility}
              disabled={isConfiguring}
            >
              {showSecretKey ? <FaEyeSlash /> : <FaEye />}
            </ToggleButton>
          </FormInput>
        </FormGroup>

        <ConfigButton
          type="submit"
          disabled={isConfiguring || !secretKey.trim()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isConfiguring ? '🔐 Configurando...' : '🔐 Configurar Wallet'}
        </ConfigButton>
      </ConfigForm>

      {/* Mensajes de estado */}
      {status && (
        <StatusMessage className={status.type}>
          {status.message}
        </StatusMessage>
      )}

      {walletStatus && (
        <StatusMessage className={walletStatus.type}>
          {walletStatus.message}
        </StatusMessage>
      )}

      {/* Información de testnet */}
      {testnetInfo && (
        <NetworkInfo>
          <NetworkTitle>
            <FaNetworkWired />
            Información de Testnet
          </NetworkTitle>
          <NetworkDetails>
            <NetworkItem>
              <NetworkLabel>Red:</NetworkLabel>
              <NetworkValue>{testnetInfo.network}</NetworkValue>
            </NetworkItem>
            <NetworkItem>
              <NetworkLabel>RPC URL:</NetworkLabel>
              <NetworkValue>{testnetInfo.rpcUrl}</NetworkValue>
            </NetworkItem>
            <NetworkItem>
              <NetworkLabel>Horizon URL:</NetworkLabel>
              <NetworkValue>{testnetInfo.horizonUrl}</NetworkValue>
            </NetworkItem>
            <NetworkItem>
              <NetworkLabel>Estado:</NetworkLabel>
              <NetworkValue>
                {testnetInfo.hasSecretKey ? (
                  <span style={{ color: 'var(--success)' }}>✅ Configurado</span>
                ) : (
                  <span style={{ color: 'var(--warning)' }}>⚠️ No configurado</span>
                )}
              </NetworkValue>
            </NetworkItem>
          </NetworkDetails>
        </NetworkInfo>
      )}

      {/* Instrucciones */}
      <div style={{ marginTop: 'var(--spacing-4)', padding: 'var(--spacing-4)', background: 'var(--gray-50)', borderRadius: 'var(--border-radius-lg)' }}>
        <h4 style={{ marginBottom: 'var(--spacing-2)', color: 'var(--gray-800)' }}>📋 Instrucciones:</h4>
        <ol style={{ color: 'var(--gray-600)', fontSize: 'var(--font-size-sm)', lineHeight: '1.6' }}>
          <li>Obtén tu secret key de testnet desde <strong>Freighter</strong> o <strong>Stellar Laboratory</strong></li>
          <li>Pega tu secret key en el campo de arriba</li>
          <li>Haz clic en "Configurar Wallet"</li>
          <li>¡Listo para hacer pruebas reales en testnet!</li>
        </ol>
      </div>
    </WalletConfigContainer>
  );
};

export default WalletConfig;

