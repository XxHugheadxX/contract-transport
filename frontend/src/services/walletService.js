// 🔐 SERVICIO DE WALLET REAL PARA TRANSPORTAPP
// Integración completa con Stellar/Soroban usando Stellar SDK

import { 
  Keypair, 
  Server, 
  TransactionBuilder, 
  Networks, 
  Asset,
  Operation,
  TimeoutInfinite
} from 'stellar-sdk';
import { TESTNET_CONFIG, validateTestnetConfig, updateSecretKey } from '../config/testnet';

class WalletService {
  constructor() {
    this.keypair = null;
    this.server = null;
    this.network = TESTNET_CONFIG.network;
    this.isInitialized = false;
    this.account = null;
  }

  // 🚀 INICIALIZAR EL SERVICIO DE WALLET
  async initialize() {
    try {
      console.log('🔐 Inicializando servicio de wallet de testnet...');
      
      // Verificar configuración de testnet
      const validation = validateTestnetConfig();
      if (!validation.valid) {
        console.error('❌ Configuración de testnet inválida:', validation.issues);
        throw new Error('Configuración de testnet inválida. Verifica tu secret key.');
      }

      // Crear keypair desde la secret key de testnet
      this.keypair = Keypair.fromSecret(TESTNET_CONFIG.secretKey);
      console.log('✅ Keypair de testnet creado:', this.keypair.publicKey());

      // Configurar servidor Horizon de testnet
      this.server = new Server(TESTNET_CONFIG.horizonUrl);
      console.log('✅ Servidor Horizon de testnet configurado:', TESTNET_CONFIG.horizonUrl);

      // Cargar información de la cuenta
      await this.loadAccount();
      
      this.isInitialized = true;
      console.log('✅ Servicio de wallet de testnet inicializado correctamente');
      
      return { 
        success: true, 
        publicKey: this.keypair.publicKey(),
        network: this.network,
        config: TESTNET_CONFIG
      };
      
    } catch (error) {
      console.error('❌ Error al inicializar wallet de testnet:', error);
      return { success: false, error: error.message };
    }
  }

  // 📋 CARGAR INFORMACIÓN DE LA CUENTA
  async loadAccount() {
    try {
      console.log('📋 Cargando información de cuenta...');
      
      this.account = await this.server.loadAccount(this.keypair.publicKey());
      console.log('✅ Cuenta cargada:', this.account.accountId());
      console.log('💰 Balance XLM:', this.getNativeBalance());
      
      return { success: true, account: this.account };
      
    } catch (error) {
      console.error('❌ Error al cargar cuenta:', error);
      throw error;
    }
  }

  // 💰 OBTENER BALANCE NATIVO (XLM)
  getNativeBalance() {
    if (!this.account) return '0';
    
    const nativeBalance = this.account.balances.find(b => b.asset_type === 'native');
    return nativeBalance ? nativeBalance.balance : '0';
  }

  // 🪙 OBTENER BALANCE DE TOKENS PERSONALIZADOS
  getCustomTokenBalances() {
    if (!this.account) return [];
    
    return this.account.balances
      .filter(b => b.asset_type !== 'native')
      .map(balance => ({
        asset: balance.asset_code,
        issuer: balance.asset_issuer,
        balance: balance.balance,
        type: balance.asset_type
      }));
  }

  // 💳 ENVIAR PAGO XLM
  async sendPayment(destination, amount, memo = '') {
    try {
      console.log(`💳 Enviando ${amount} XLM a ${destination}...`);
      
      if (!this.isInitialized) {
        throw new Error('Wallet no inicializado');
      }

      // Recargar cuenta para obtener el último sequence number
      await this.loadAccount();

      // Crear transacción
      const transaction = new TransactionBuilder(this.account, {
        fee: await this.server.fetchBaseFee(),
        networkPassphrase: TESTNET_CONFIG.networkPassphrase
      })
      .addOperation(Operation.payment({
        destination: destination,
        asset: Asset.native(),
        amount: amount.toString()
      }))
      .addMemo(memo ? { type: 'text', value: memo } : null)
      .setTimeout(TimeoutInfinite)
      .build();

      // Firmar transacción
      transaction.sign(this.keypair);

      // Enviar transacción
      const result = await this.server.submitTransaction(transaction);
      
      console.log('✅ Pago enviado exitosamente:', result.hash);
      return { 
        success: true, 
        hash: result.hash, 
        amount: amount,
        destination: destination 
      };
      
    } catch (error) {
      console.error('❌ Error al enviar pago:', error);
      return { success: false, error: error.message };
    }
  }

  // 🚗 REGISTRAR CHOFER EN BLOCKCHAIN
  async registerDriverOnChain(driverData) {
    try {
      console.log('🚗 Registrando chofer en blockchain:', driverData);
      
      if (!this.isInitialized) {
        throw new Error('Wallet no inicializado');
      }

      // Recargar cuenta
      await this.loadAccount();

      // Crear transacción con datos del chofer
      const transaction = new TransactionBuilder(this.account, {
        fee: await this.server.fetchBaseFee(),
        networkPassphrase: TESTNET_CONFIG.networkPassphrase
      })
      .addOperation(Operation.manageData({
        name: `driver_${driverData.driverId}`,
        value: JSON.stringify({
          firstName: driverData.firstName,
          lastName: driverData.lastName,
          licenseNumber: driverData.licenseNumber,
          vehicleType: driverData.vehicleType,
          walletAddress: driverData.walletAddress,
          timestamp: new Date().toISOString()
        })
      }))
      .setTimeout(TimeoutInfinite)
      .build();

      // Firmar y enviar
      transaction.sign(this.keypair);
      const result = await this.server.submitTransaction(transaction);
      
      console.log('✅ Chofer registrado en blockchain:', result.hash);
      return { 
        success: true, 
        hash: result.hash, 
        driverId: driverData.driverId 
      };
      
    } catch (error) {
      console.error('❌ Error al registrar chofer:', error);
      return { success: false, error: error.message };
    }
  }

  // 💳 PROCESAR PAGO NFC REAL
  async processNFCPaymentReal(paymentData) {
    try {
      console.log('💳 Procesando pago NFC real:', paymentData);
      
      if (!this.isInitialized) {
        throw new Error('Wallet no inicializado');
      }

      // Recargar cuenta
      await this.loadAccount();

      // Crear transacción de pago
      const transaction = new TransactionBuilder(this.account, {
        fee: await this.server.fetchBaseFee(),
        networkPassphrase: TESTNET_CONFIG.networkPassphrase
      })
      .addOperation(Operation.payment({
        destination: paymentData.driverWallet,
        asset: Asset.native(),
        amount: paymentData.amount.toString()
      }))
      .addMemo({
        type: 'text',
        value: `NFC_PAYMENT_${paymentData.rideId}`
      })
      .setTimeout(TimeoutInfinite)
      .build();

      // Firmar y enviar
      transaction.sign(this.keypair);
      const result = await this.server.submitTransaction(transaction);
      
      console.log('✅ Pago NFC procesado exitosamente:', result.hash);
      return { 
        success: true, 
        hash: result.hash, 
        amount: paymentData.amount,
        rideId: paymentData.rideId 
      };
      
    } catch (error) {
      console.error('❌ Error al procesar pago NFC:', error);
      return { success: false, error: error.message };
    }
  }

  // 🎁 MINTEAR NFT DE RECOMPENSA
  async mintRewardNFTReal(rewardData) {
    try {
      console.log('🎁 Minteando NFT de recompensa real:', rewardData);
      
      if (!this.isInitialized) {
        throw new Error('Wallet no inicializado');
      }

      // Recargar cuenta
      await this.loadAccount();

      // Crear transacción para NFT
      const transaction = new TransactionBuilder(this.account, {
        fee: await this.server.fetchBaseFee(),
        networkPassphrase: TESTNET_CONFIG.networkPassphrase
      })
      .addOperation(Operation.manageData({
        name: `nft_${rewardData.userId}_${Date.now()}`,
        value: JSON.stringify({
          userId: rewardData.userId,
          rewardType: rewardData.rewardType,
          rewardLevel: rewardData.rewardLevel,
          metadata: rewardData.metadata,
          timestamp: new Date().toISOString(),
          nftId: `nft-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        })
      }))
      .setTimeout(TimeoutInfinite)
      .build();

      // Firmar y enviar
      transaction.sign(this.keypair);
      const result = await this.server.submitTransaction(transaction);
      
      console.log('✅ NFT minteado exitosamente:', result.hash);
      return { 
        success: true, 
        hash: result.hash, 
        nftId: `nft-${Date.now()}` 
      };
      
    } catch (error) {
      console.error('❌ Error al mintear NFT:', error);
      return { success: false, error: error.message };
    }
  }

  // 🔄 OBTENER HISTORIAL DE TRANSACCIONES REAL
  async getTransactionHistoryReal(limit = 10) {
    try {
      console.log('🔄 Obteniendo historial real de transacciones...');
      
      if (!this.isInitialized) {
        throw new Error('Wallet no inicializado');
      }

      const transactions = await this.server
        .transactions()
        .forAccount(this.keypair.publicKey())
        .order('desc')
        .limit(limit)
        .call();

      const formattedTransactions = transactions.records.map(tx => ({
        id: tx.hash,
        hash: tx.hash,
        type: tx.operations.length > 0 ? tx.operations[0].type : 'unknown',
        amount: this.extractAmountFromTransaction(tx),
        timestamp: tx.created_at,
        status: tx.successful ? 'success' : 'failed',
        description: this.getTransactionDescription(tx),
        operations: tx.operations.length
      }));

      console.log('✅ Historial obtenido:', formattedTransactions.length, 'transacciones');
      return { success: true, transactions: formattedTransactions };
      
    } catch (error) {
      console.error('❌ Error al obtener historial:', error);
      return { success: false, error: error.message };
    }
  }

  // 📝 EXTRAER MONTO DE TRANSACCIÓN
  extractAmountFromTransaction(transaction) {
    try {
      const paymentOp = transaction.operations.find(op => op.type === 'payment');
      if (paymentOp && paymentOp.asset === 'native') {
        return paymentOp.amount;
      }
      return '0';
    } catch (error) {
      return '0';
    }
  }

  // 📝 OBTENER DESCRIPCIÓN DE TRANSACCIÓN
  getTransactionDescription(transaction) {
    try {
      const op = transaction.operations[0];
      if (op.type === 'payment') {
        return `Pago de ${op.amount} XLM`;
      } else if (op.type === 'manage_data') {
        if (op.name.startsWith('driver_')) {
          return 'Registro de chofer';
        } else if (op.name.startsWith('nft_')) {
          return 'NFT de recompensa minteado';
        }
        return 'Datos gestionados';
      }
      return 'Transacción procesada';
    } catch (error) {
      return 'Transacción';
    }
  }

  // 🌐 CAMBIAR RED (SOLO TESTNET POR AHORA)
  async switchNetwork(newNetwork) {
    try {
      console.log(`🌐 Cambiando a red: ${newNetwork}`);
      
      // Por ahora solo soportamos testnet
      if (newNetwork !== 'testnet') {
        throw new Error(`Red no soportada: ${newNetwork}. Solo testnet está disponible por ahora.`);
      }

      this.network = newNetwork;
      
      // Reconfigurar servidor de testnet
      this.server = new Server(TESTNET_CONFIG.horizonUrl);
      
      // Recargar cuenta
      await this.loadAccount();
      
      console.log(`✅ Cambio a red ${newNetwork} completado`);
      return { success: true, network: newNetwork };
      
    } catch (error) {
      console.error('❌ Error al cambiar red:', error);
      return { success: false, error: error.message };
    }
  }

  // 📋 OBTENER INFORMACIÓN DEL WALLET
  getWalletInfo() {
    if (!this.isInitialized) {
      return { error: 'Wallet no inicializado' };
    }

    return {
      publicKey: this.keypair.publicKey(),
      network: this.network,
      balance: this.getNativeBalance(),
      customTokens: this.getCustomTokenBalances(),
      accountId: this.account ? this.account.accountId() : null,
      sequenceNumber: this.account ? this.account.sequenceNumber() : null
    };
  }

  // 🔒 VERIFICAR SALDO SUFICIENTE
  hasSufficientBalance(amount) {
    const currentBalance = parseFloat(this.getNativeBalance());
    const requiredAmount = parseFloat(amount);
    return currentBalance >= requiredAmount;
  }
}

// 🚀 INSTANCIA SINGLETON DEL SERVICIO
const walletService = new WalletService();

export default walletService;
