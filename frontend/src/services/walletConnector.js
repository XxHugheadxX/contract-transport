// 🔌 CONECTOR DE WALLETS PARA TRANSPORTAPP DAPP
// Integración con múltiples wallets de Stellar/Soroban

import { 
  Keypair, 
  Server, 
  TransactionBuilder, 
  Asset,
  Operation,
  TimeoutInfinite
} from 'stellar-sdk';
import { TESTNET_CONFIG } from '../config/testnet';

class WalletConnector {
  constructor() {
    this.connectedWallet = null;
    this.server = null;
    this.network = TESTNET_CONFIG.network;
    this.isConnected = false;
    this.account = null;
    this.balanceUpdateInterval = null;
    this.walletType = null; // 'freighter', 'albedo', 'secret_key'
  }

  // 🚀 INICIALIZAR CONECTOR
  async initialize() {
    try {
      console.log('🔌 Inicializando conector de wallets...');
      
      // Configurar servidor Horizon
      this.server = new Server(TESTNET_CONFIG.horizonUrl);
      console.log('✅ Servidor Horizon configurado:', TESTNET_CONFIG.horizonUrl);
      
      return { success: true };
      
    } catch (error) {
      console.error('❌ Error al inicializar conector:', error);
      return { success: false, error: error.message };
    }
  }

  // 🔐 CONECTAR CON FREIGHTER
  async connectFreighter() {
    try {
      console.log('🔐 Intentando conectar con Freighter...');
      
      // Verificar si Freighter está instalado
      if (typeof window.freighterApi === 'undefined') {
        throw new Error('Freighter no está instalado. Por favor, instala la extensión de Freighter.');
      }

      // Solicitar conexión
      const isConnected = await window.freighterApi.isConnected();
      
      if (!isConnected) {
        await window.freighterApi.connect();
      }

      // Obtener información de la cuenta
      const publicKey = await window.freighterApi.getPublicKey();
      const network = await window.freighterApi.getNetwork();
      
      if (network !== 'TESTNET') {
        throw new Error('Por favor, cambia Freighter a la red TESTNET');
      }

      this.connectedWallet = {
        type: 'freighter',
        publicKey,
        network,
        api: window.freighterApi
      };

      this.walletType = 'freighter';
      this.isConnected = true;

      // Cargar información de la cuenta
      await this.loadAccountInfo(publicKey);
      
      // Iniciar actualización automática de balance
      this.startBalanceUpdates();

      console.log('✅ Conectado con Freighter:', publicKey);
      return { 
        success: true, 
        walletType: 'freighter',
        publicKey,
        network 
      };
      
    } catch (error) {
      console.error('❌ Error al conectar con Freighter:', error);
      return { success: false, error: error.message };
    }
  }

  // 🔐 CONECTAR CON ALBEDO
  async connectAlbedo() {
    try {
      console.log('🔐 Intentando conectar con Albedo...');
      
      // Verificar si Albedo está disponible
      if (typeof window.Albedo === 'undefined') {
        throw new Error('Albedo no está disponible. Por favor, instala la extensión de Albedo.');
      }

      // Solicitar conexión
      const result = await window.Albedo.publicKey({
        network: 'testnet'
      });

      this.connectedWallet = {
        type: 'albedo',
        publicKey: result.pubkey,
        network: 'testnet',
        api: window.Albedo
      };

      this.walletType = 'albedo';
      this.isConnected = true;

      // Cargar información de la cuenta
      await this.loadAccountInfo(result.pubkey);
      
      // Iniciar actualización automática de balance
      this.startBalanceUpdates();

      console.log('✅ Conectado con Albedo:', result.pubkey);
      return { 
        success: true, 
        walletType: 'albedo',
        publicKey: result.pubkey,
        network: 'testnet'
      };
      
    } catch (error) {
      console.error('❌ Error al conectar con Albedo:', error);
      return { success: false, error: error.message };
    }
  }

  // 🔑 CONECTAR CON SECRET KEY
  async connectSecretKey(secretKey) {
    try {
      console.log('🔑 Conectando con secret key...');
      
      // Crear keypair desde la secret key
      const keypair = Keypair.fromSecret(secretKey);
      const publicKey = keypair.publicKey();

      this.connectedWallet = {
        type: 'secret_key',
        publicKey,
        network: 'testnet',
        keypair
      };

      this.walletType = 'secret_key';
      this.isConnected = true;

      // Cargar información de la cuenta
      await this.loadAccountInfo(publicKey);
      
      // Iniciar actualización automática de balance
      this.startBalanceUpdates();

      console.log('✅ Conectado con secret key:', publicKey);
      return { 
        success: true, 
        walletType: 'secret_key',
        publicKey,
        network: 'testnet'
      };
      
    } catch (error) {
      console.error('❌ Error al conectar con secret key:', error);
      return { success: false, error: error.message };
    }
  }

  // 📋 CARGAR INFORMACIÓN DE CUENTA
  async loadAccountInfo(publicKey) {
    try {
      console.log('📋 Cargando información de cuenta:', publicKey);
      
      this.account = await this.server.loadAccount(publicKey);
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

  // 🔄 INICIAR ACTUALIZACIONES AUTOMÁTICAS DE BALANCE
  startBalanceUpdates() {
    // Limpiar intervalo existente
    if (this.balanceUpdateInterval) {
      clearInterval(this.balanceUpdateInterval);
    }

    // Actualizar balance cada 30 segundos
    this.balanceUpdateInterval = setInterval(async () => {
      if (this.isConnected && this.connectedWallet) {
        try {
          await this.loadAccountInfo(this.connectedWallet.publicKey);
          console.log('💰 Balance actualizado:', this.getNativeBalance());
        } catch (error) {
          console.warn('⚠️ Error al actualizar balance:', error.message);
        }
      }
    }, 30000);

    console.log('🔄 Actualizaciones automáticas de balance iniciadas');
  }

  // 💳 ENVIAR PAGO XLM
  async sendPayment(destination, amount, memo = '') {
    try {
      console.log(`💳 Enviando ${amount} XLM a ${destination}...`);
      
      if (!this.isConnected) {
        throw new Error('Wallet no conectado');
      }

      // Recargar cuenta para obtener el último sequence number
      await this.loadAccountInfo(this.connectedWallet.publicKey);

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

      let result;

      // Firmar y enviar según el tipo de wallet
      if (this.walletType === 'freighter') {
        // Usar Freighter para firmar
        const signedTx = await window.freighterApi.signTransaction(
          transaction.toXDR(),
          TESTNET_CONFIG.networkPassphrase
        );
        
        const parsedTx = TransactionBuilder.fromXDR(
          signedTx,
          TESTNET_CONFIG.networkPassphrase
        );
        
        result = await this.server.submitTransaction(parsedTx);
        
      } else if (this.walletType === 'albedo') {
        // Usar Albedo para firmar
        const signedTx = await window.Albedo.tx({
          xdr: transaction.toXDR(),
          network: 'testnet'
        });
        
        result = await this.server.submitTransaction(
          TransactionBuilder.fromXDR(signedTx.signed_envelope_xdr, TESTNET_CONFIG.networkPassphrase)
        );
        
      } else if (this.walletType === 'secret_key') {
        // Firmar localmente
        transaction.sign(this.connectedWallet.keypair);
        result = await this.server.submitTransaction(transaction);
      }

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
      
      if (!this.isConnected) {
        throw new Error('Wallet no conectado');
      }

      // Recargar cuenta
      await this.loadAccountInfo(this.connectedWallet.publicKey);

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

      let result;

      // Firmar y enviar según el tipo de wallet
      if (this.walletType === 'freighter') {
        const signedTx = await window.freighterApi.signTransaction(
          transaction.toXDR(),
          TESTNET_CONFIG.networkPassphrase
        );
        
        const parsedTx = TransactionBuilder.fromXDR(
          signedTx,
          TESTNET_CONFIG.networkPassphrase
        );
        
        result = await this.server.submitTransaction(parsedTx);
        
      } else if (this.walletType === 'albedo') {
        const signedTx = await window.Albedo.tx({
          xdr: transaction.toXDR(),
          network: 'testnet'
        });
        
        result = await this.server.submitTransaction(
          TransactionBuilder.fromXDR(signedTx.signed_envelope_xdr, TESTNET_CONFIG.networkPassphrase)
        );
        
      } else if (this.walletType === 'secret_key') {
        transaction.sign(this.connectedWallet.keypair);
        result = await this.server.submitTransaction(transaction);
      }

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
      
      if (!this.isConnected) {
        throw new Error('Wallet no conectado');
      }

      // Recargar cuenta
      await this.loadAccountInfo(this.connectedWallet.publicKey);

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

      let result;

      // Firmar y enviar según el tipo de wallet
      if (this.walletType === 'freighter') {
        const signedTx = await window.freighterApi.signTransaction(
          transaction.toXDR(),
          TESTNET_CONFIG.networkPassphrase
        );
        
        const parsedTx = TransactionBuilder.fromXDR(
          signedTx,
          TESTNET_CONFIG.networkPassphrase
        );
        
        result = await this.server.submitTransaction(parsedTx);
        
      } else if (this.walletType === 'albedo') {
        const signedTx = await window.Albedo.tx({
          xdr: transaction.toXDR(),
          network: 'testnet'
        });
        
        result = await this.server.submitTransaction(
          TransactionBuilder.fromXDR(signedTx.signed_envelope_xdr, TESTNET_CONFIG.networkPassphrase)
        );
        
      } else if (this.walletType === 'secret_key') {
        transaction.sign(this.connectedWallet.keypair);
        result = await this.server.submitTransaction(transaction);
      }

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

  // 🔄 OBTENER HISTORIAL DE TRANSACCIONES
  async getTransactionHistory(limit = 10) {
    try {
      console.log('🔄 Obteniendo historial de transacciones...');
      
      if (!this.isConnected) {
        throw new Error('Wallet no conectado');
      }

      const transactions = await this.server
        .transactions()
        .forAccount(this.connectedWallet.publicKey)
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

  // 🔌 DESCONECTAR WALLET
  disconnect() {
    try {
      console.log('🔌 Desconectando wallet...');
      
      // Limpiar intervalo de actualizaciones
      if (this.balanceUpdateInterval) {
        clearInterval(this.balanceUpdateInterval);
        this.balanceUpdateInterval = null;
      }

      // Limpiar estado
      this.connectedWallet = null;
      this.isConnected = false;
      this.account = null;
      this.walletType = null;

      console.log('✅ Wallet desconectado');
      return { success: true };
      
    } catch (error) {
      console.error('❌ Error al desconectar:', error);
      return { success: false, error: error.message };
    }
  }

  // 📋 OBTENER INFORMACIÓN DEL WALLET
  getWalletInfo() {
    if (!this.isConnected) {
      return { error: 'Wallet no conectado' };
    }

    return {
      type: this.walletType,
      publicKey: this.connectedWallet.publicKey,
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

  // 🌐 VERIFICAR WALLETS DISPONIBLES
  getAvailableWallets() {
    const wallets = [];
    
    if (typeof window.freighterApi !== 'undefined') {
      wallets.push({ type: 'freighter', name: 'Freighter', available: true });
    } else {
      wallets.push({ type: 'freighter', name: 'Freighter', available: false });
    }
    
    if (typeof window.Albedo !== 'undefined') {
      wallets.push({ type: 'albedo', name: 'Albedo', available: true });
    } else {
      wallets.push({ type: 'albedo', name: 'Albedo', available: false });
    }
    
    wallets.push({ type: 'secret_key', name: 'Secret Key', available: true });
    
    return wallets;
  }
}

// 🚀 INSTANCIA SINGLETON DEL CONECTOR
const walletConnector = new WalletConnector();

export default walletConnector;

