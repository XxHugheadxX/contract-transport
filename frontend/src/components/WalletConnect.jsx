// 🔌 COMPONENTE DE CONEXIÓN DE WALLET PARA DAPP
// Interfaz moderna para conectar múltiples wallets y mostrar balances

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaWallet, 
  FaKey, 
  FaNetworkWired, 
  FaCheckCircle, 
  FaExclamationTriangle,
  FaEye,
  FaEyeSlash,
  FaCopy,
  FaQrcode,
  FaRefresh,
  FaDisconnect
} from 'react-icons/fa';
import walletConnector from '../services/walletConnector';

const WalletConnectContainer = styled.div`
  background: var(--white);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  max-width: 700px;
  margin: 0 auto;
`;

const ConnectHeader = styled.div`
  text-align: center;
  margin-bottom: var(--spacing-6);
`;

const ConnectTitle = styled.h2`
  font-family: var(--font-family-accent);
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--spacing-2);
`;

const ConnectSubtitle = styled.p`
  color: var(--gray-600);
  font-size: var(--font-size-base);
`;

const WalletGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
`;

const WalletCard = styled(motion.div)`
  background: var(--white);
  border: 2px solid var(--gray-200);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-4);
  text-align: center;
  cursor: pointer;
  transition: all var(--transition-normal);
  
  &:hover {
    border-color: var(--primary);
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
  
  &.available {
    border-color: var(--success);
    background: rgba(16, 185, 129, 0.05);
  }
  
  &.unavailable {
    border-color: var(--gray-300);
    background: var(--gray-50);
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  &.connected {
    border-color: var(--primary);
    background: rgba(99, 102, 241, 0.1);
  }
`;

const WalletIcon = styled.div`
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-3);
  color: var(--primary);
`;

const WalletName = styled.h3`
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--gray-800);
  margin-bottom: var(--spacing-2);
`;

const WalletStatus = styled.div`
  font-size: var(--font-size-sm);
  color: var(--gray-600);
  
  &.available {
    color: var(--success);
  }
  
  &.unavailable {
    color: var(--gray-500);
  }
`;

const SecretKeyForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  margin-top: var(--spacing-4);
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

const ConnectButton = styled(motion.button)`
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

const WalletInfo = styled.div`
  background: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-4);
  margin-top: var(--spacing-4);
`;

const WalletInfoHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-3);
`;

const WalletInfoTitle = styled.h3`
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--gray-800);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

const DisconnectButton = styled.button`
  background: var(--error);
  color: white;
  border: none;
  padding: var(--spacing-2) var(--spacing-3);
  border-radius: var(--border-radius-md);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: all var(--transition-normal);
  
  &:hover {
    background: var(--error-dark);
    transform: translateY(-1px);
  }
`;

const BalanceDisplay = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-4);
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const BalanceItem = styled.div`
  background: var(--white);
  border: 1px solid var(--gray-200);
  border-radius: var(--border-radius-md);
  padding: var(--spacing-3);
  text-align: center;
`;

const BalanceLabel = styled.div`
  font-size: var(--font-size-sm);
  color: var(--gray-600);
  margin-bottom: var(--spacing-1);
`;

const BalanceValue = styled.div`
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--gray-800);
  font-family: var(--font-family-mono);
`;

const PublicKeyDisplay = styled.div`
  background: var(--white);
  border: 1px solid var(--gray-200);
  border-radius: var(--border-radius-md);
  padding: var(--spacing-3);
  margin-bottom: var(--spacing-3);
`;

const PublicKeyLabel = styled.div`
  font-size: var(--font-size-sm);
  color: var(--gray-600);
  margin-bottom: var(--spacing-2);
`;

const PublicKeyValue = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-sm);
  color: var(--gray-800);
  word-break: break-all;
`;

const CopyButton = styled.button`
  background: var(--primary);
  color: white;
  border: none;
  padding: var(--spacing-1) var(--spacing-2);
  border-radius: var(--border-radius-sm);
  font-size: var(--font-size-xs);
  cursor: pointer;
  transition: all var(--transition-normal);
  
  &:hover {
    background: var(--primary-dark);
    transform: scale(1.05);
  }
`;

const StatusMessage = styled.div`
  padding: var(--spacing-3);
  border-radius: var(--border-radius-lg);
  font-weight: var(--font-weight-medium);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-top: var(--spacing-4);
  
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

const WalletConnect = () => {
  const [availableWallets, setAvailableWallets] = useState([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [status, setStatus] = useState(null);
  const [walletInfo, setWalletInfo] = useState(null);
  const [showSecretKeyForm, setShowSecretKeyForm] = useState(false);
  const [secretKey, setSecretKey] = useState('');
  const [showSecretKey, setShowSecretKey] = useState(false);

  useEffect(() => {
    initializeWalletConnector();
    checkAvailableWallets();
  }, []);

  const initializeWalletConnector = async () => {
    try {
      await walletConnector.initialize();
    } catch (error) {
      console.error('Error al inicializar conector:', error);
    }
  };

  const checkAvailableWallets = () => {
    const wallets = walletConnector.getAvailableWallets();
    setAvailableWallets(wallets);
  };

  const connectWallet = async (walletType) => {
    setIsConnecting(true);
    setStatus(null);

    try {
      let result;

      switch (walletType) {
        case 'freighter':
          result = await walletConnector.connectFreighter();
          break;
        case 'albedo':
          result = await walletConnector.connectAlbedo();
          break;
        case 'secret_key':
          if (!secretKey.trim()) {
            setStatus({ type: 'error', message: '❌ Por favor, ingresa tu secret key' });
            setIsConnecting(false);
            return;
          }
          result = await walletConnector.connectSecretKey(secretKey.trim());
          break;
        default:
          throw new Error('Tipo de wallet no soportado');
      }

      if (result.success) {
        setStatus({ type: 'success', message: `✅ Conectado con ${walletType}` });
        setWalletInfo(walletConnector.getWalletInfo());
        setShowSecretKeyForm(false);
        setSecretKey('');
        
        // Actualizar estado de wallets disponibles
        checkAvailableWallets();
      } else {
        setStatus({ type: 'error', message: `❌ Error: ${result.error}` });
      }
    } catch (error) {
      setStatus({ type: 'error', message: `❌ Error: ${error.message}` });
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = async () => {
    try {
      const result = await walletConnector.disconnect();
      if (result.success) {
        setStatus({ type: 'success', message: '✅ Wallet desconectado' });
        setWalletInfo(null);
        checkAvailableWallets();
      }
    } catch (error) {
      setStatus({ type: 'error', message: `❌ Error al desconectar: ${error.message}` });
    }
  };

  const copyPublicKey = () => {
    if (walletInfo?.publicKey) {
      navigator.clipboard.writeText(walletInfo.publicKey);
      setStatus({ type: 'success', message: '✅ Public key copiada al portapapeles' });
    }
  };

  const refreshBalance = async () => {
    if (walletInfo?.publicKey) {
      try {
        await walletConnector.loadAccountInfo(walletInfo.publicKey);
        setWalletInfo(walletConnector.getWalletInfo());
        setStatus({ type: 'success', message: '💰 Balance actualizado' });
      } catch (error) {
        setStatus({ type: 'error', message: `❌ Error al actualizar balance: ${error.message}` });
      }
    }
  };

  const toggleSecretKeyVisibility = () => {
    setShowSecretKey(!showSecretKey);
  };

  const getWalletCardClass = (wallet) => {
    if (walletInfo && walletInfo.type === wallet.type) return 'connected';
    if (wallet.available) return 'available';
    return 'unavailable';
  };

  const getWalletStatusText = (wallet) => {
    if (walletInfo && walletInfo.type === wallet.type) return 'Conectado';
    if (wallet.available) return 'Disponible';
    return 'No disponible';
  };

  return (
    <WalletConnectContainer>
      <ConnectHeader>
        <ConnectTitle>🔌 Conectar Wallet</ConnectTitle>
        <ConnectSubtitle>
          Conecta tu wallet para usar TransportApp como dApp
        </ConnectSubtitle>
      </ConnectHeader>

      {/* Grid de wallets disponibles */}
      <WalletGrid>
        {availableWallets.map((wallet) => (
          <WalletCard
            key={wallet.type}
            className={getWalletCardClass(wallet)}
            onClick={() => {
              if (wallet.available && wallet.type !== 'secret_key') {
                connectWallet(wallet.type);
              } else if (wallet.type === 'secret_key') {
                setShowSecretKeyForm(!showSecretKeyForm);
              }
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <WalletIcon>
              {wallet.type === 'freighter' && <FaWallet />}
              {wallet.type === 'albedo' && <FaNetworkWired />}
              {wallet.type === 'secret_key' && <FaKey />}
            </WalletIcon>
            <WalletName>{wallet.name}</WalletName>
            <WalletStatus className={getWalletCardClass(wallet)}>
              {getWalletStatusText(wallet)}
            </WalletStatus>
          </WalletCard>
        ))}
      </WalletGrid>

      {/* Formulario de secret key */}
      <AnimatePresence>
        {showSecretKeyForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SecretKeyForm onSubmit={(e) => e.preventDefault()}>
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
                    disabled={isConnecting}
                  />
                  <ToggleButton
                    type="button"
                    onClick={toggleSecretKeyVisibility}
                    disabled={isConnecting}
                  >
                    {showSecretKey ? <FaEyeSlash /> : <FaEye />}
                  </ToggleButton>
                </FormInput>
              </FormGroup>

              <ConnectButton
                onClick={() => connectWallet('secret_key')}
                disabled={isConnecting || !secretKey.trim()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isConnecting ? '🔐 Conectando...' : '🔐 Conectar con Secret Key'}
              </ConnectButton>
            </SecretKeyForm>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Información del wallet conectado */}
      {walletInfo && (
        <WalletInfo>
          <WalletInfoHeader>
            <WalletInfoTitle>
              <FaWallet />
              Wallet Conectado
            </WalletInfoTitle>
            <DisconnectButton onClick={disconnectWallet}>
              <FaDisconnect />
              Desconectar
            </DisconnectButton>
          </WalletInfoHeader>

          {/* Public Key */}
          <PublicKeyDisplay>
            <PublicKeyLabel>Public Key:</PublicKeyLabel>
            <PublicKeyValue>
              {walletInfo.publicKey}
              <CopyButton onClick={copyPublicKey}>
                <FaCopy />
                Copiar
              </CopyButton>
            </PublicKeyValue>
          </PublicKeyDisplay>

          {/* Balances */}
          <BalanceDisplay>
            <BalanceItem>
              <BalanceLabel>Balance XLM</BalanceLabel>
              <BalanceValue>
                {parseFloat(walletInfo.balance).toFixed(4)} XLM
              </BalanceValue>
            </BalanceItem>
            <BalanceItem>
              <BalanceLabel>Red</BalanceLabel>
              <BalanceValue>{walletInfo.network}</BalanceValue>
            </BalanceItem>
          </BalanceDisplay>

          {/* Botón de actualizar balance */}
          <ConnectButton
            onClick={refreshBalance}
            style={{ background: 'var(--gradient-secondary)', width: '100%' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FaRefresh />
            Actualizar Balance
          </ConnectButton>
        </WalletInfo>
      )}

      {/* Mensajes de estado */}
      <AnimatePresence>
        {status && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <StatusMessage className={status.type}>
              {status.message}
            </StatusMessage>
          </motion.div>
        )}
      </AnimatePresence>
    </WalletConnectContainer>
  );
};

export default WalletConnect;

