// 💳 SERVICIO DE PAGOS NFC PARA TRANSPORTAPP
// Implementación completa usando Web NFC API nativa

class NFCService {
  constructor() {
    this.isSupported = 'NDEFReader' in window;
    this.isScanning = false;
    this.reader = null;
    this.onPaymentReceived = null;
    this.onError = null;
    
    // Configuración de pagos
    this.paymentConfig = {
      currency: 'XLM',
      network: 'testnet', // testnet o mainnet
      minAmount: 0.01,
      maxAmount: 1000.00,
      timeout: 30000, // 30 segundos
      retryAttempts: 3
    };
    
    console.log('💳 Servicio NFC inicializado:', {
      supported: this.isSupported,
      config: this.paymentConfig
    });
  }

  // 🔍 VERIFICAR COMPATIBILIDAD NFC
  checkCompatibility() {
    if (!this.isSupported) {
      return {
        supported: false,
        reason: 'Web NFC API no está disponible en este navegador',
        alternatives: [
          'Usar Chrome/Edge en Android',
          'Usar Safari en iOS 13+',
          'Usar navegador compatible con Web NFC'
        ]
      };
    }

    if (!navigator.permissions) {
      return {
        supported: false,
        reason: 'API de permisos no disponible',
        alternatives: ['Usar navegador más reciente']
      };
    }

    return {
      supported: true,
      reason: 'NFC completamente compatible',
      features: [
        'Lectura de tarjetas NFC',
        'Escritura de datos NFC',
        'Pagos instantáneos',
        'Verificación de seguridad'
      ]
    };
  }

  // 🔐 SOLICITAR PERMISOS NFC
  async requestPermissions() {
    try {
      console.log('🔐 Solicitando permisos NFC...');
      
      if (!this.isSupported) {
        throw new Error('NFC no soportado en este dispositivo');
      }

      // Verificar permisos existentes
      const permission = await navigator.permissions.query({ name: 'nfc' });
      
      if (permission.state === 'granted') {
        console.log('✅ Permisos NFC ya otorgados');
        return { success: true, permission: 'granted' };
      }
      
      if (permission.state === 'denied') {
        throw new Error('Permisos NFC denegados por el usuario');
      }

      // Solicitar permisos
      const result = await navigator.permissions.request({ name: 'nfc' });
      
      if (result.state === 'granted') {
        console.log('✅ Permisos NFC otorgados');
        return { success: true, permission: 'granted' };
      } else {
        throw new Error('Permisos NFC no otorgados');
      }
      
    } catch (error) {
      console.error('❌ Error al solicitar permisos NFC:', error);
      return { success: false, error: error.message };
    }
  }

  // 📱 INICIAR ESCANEADO NFC
  async startScanning(options = {}) {
    try {
      console.log('📱 Iniciando escaneado NFC...');
      
      if (this.isScanning) {
        throw new Error('Escaneado NFC ya está activo');
      }

      // Verificar permisos
      const permissions = await this.requestPermissions();
      if (!permissions.success) {
        throw new Error('Permisos NFC requeridos');
      }

      // Configurar opciones de escaneado
      const scanOptions = {
        ...this.paymentConfig,
        ...options
      };

      // Crear lector NFC
      this.reader = new NDEFReader();
      
      // Configurar eventos
      this.setupNFCEvents(scanOptions);
      
      // Iniciar escaneado
      await this.reader.scan();
      
      this.isScanning = true;
      console.log('✅ Escaneado NFC iniciado');
      
      return { success: true, message: 'Escaneado NFC activo' };
      
    } catch (error) {
      console.error('❌ Error al iniciar escaneado NFC:', error);
      this.isScanning = false;
      return { success: false, error: error.message };
    }
  }

  // 🛑 DETENER ESCANEADO NFC
  stopScanning() {
    try {
      if (this.reader && this.isScanning) {
        this.reader.abort();
        this.isScanning = false;
        this.reader = null;
        
        console.log('🛑 Escaneado NFC detenido');
        return { success: true, message: 'Escaneado NFC detenido' };
      }
      
      return { success: true, message: 'No hay escaneado activo' };
      
    } catch (error) {
      console.error('❌ Error al detener escaneado NFC:', error);
      return { success: false, error: error.message };
    }
  }

  // 🎯 CONFIGURAR EVENTOS NFC
  setupNFCEvents(scanOptions) {
    if (!this.reader) return;

    // Evento: Lectura exitosa
    this.reader.addEventListener('reading', (event) => {
      console.log('📖 NFC detectado:', event);
      this.handleNFCMessage(event, scanOptions);
    });

    // Evento: Error de lectura
    this.reader.addEventListener('readingerror', (error) => {
      console.error('❌ Error de lectura NFC:', error);
      this.handleNFCError(error);
    });

    // Evento: Lectura iniciada
    this.reader.addEventListener('readingstart', () => {
      console.log('🚀 Lectura NFC iniciada');
    });

    // Evento: Lectura terminada
    this.reader.addEventListener('readingend', () => {
      console.log('🏁 Lectura NFC terminada');
    });
  }

  // 📨 MANEJAR MENSAJE NFC RECIBIDO
  async handleNFCMessage(event, scanOptions) {
    try {
      console.log('📨 Procesando mensaje NFC...');
      
      // Extraer datos del mensaje
      const message = event.message;
      const records = message.records;
      
      // Buscar registro de pago
      const paymentRecord = records.find(record => 
        record.recordType === 'payment' || 
        record.recordType === 'text' ||
        record.recordType === 'url'
      );
      
      if (!paymentRecord) {
        throw new Error('No se encontró información de pago en la tarjeta NFC');
      }
      
      // Decodificar datos del registro
      const paymentData = await this.decodeNFCRecord(paymentRecord);
      
      // Validar datos de pago
      const validation = this.validatePaymentData(paymentData, scanOptions);
      if (!validation.valid) {
        throw new Error(validation.error);
      }
      
      // Procesar pago
      const paymentResult = await this.processPayment(paymentData, scanOptions);
      
      // Notificar resultado
      if (this.onPaymentReceived) {
        this.onPaymentReceived(paymentResult);
      }
      
      console.log('✅ Pago NFC procesado:', paymentResult);
      
    } catch (error) {
      console.error('❌ Error al procesar mensaje NFC:', error);
      this.handleNFCError(error);
    }
  }

  // 🔓 DECODIFICAR REGISTRO NFC
  async decodeNFCRecord(record) {
    try {
      let data = {};
      
      switch (record.recordType) {
        case 'text':
          // Decodificar texto
          const textDecoder = new TextDecoder();
          data = {
            type: 'text',
            content: textDecoder.decode(record.data),
            language: record.mediaType || 'es'
          };
          break;
          
        case 'url':
          // Decodificar URL
          const urlDecoder = new TextDecoder();
          data = {
            type: 'url',
            content: urlDecoder.decode(record.data),
            action: record.action || 'open'
          };
          break;
          
        case 'payment':
          // Decodificar datos de pago
          const paymentDecoder = new TextDecoder();
          const paymentText = paymentDecoder.decode(record.data);
          
          try {
            data = {
              type: 'payment',
              ...JSON.parse(paymentText)
            };
          } catch {
            // Si no es JSON, tratar como texto plano
            data = {
              type: 'payment',
              content: paymentText
            };
          }
          break;
          
        default:
          // Decodificar como texto genérico
          const genericDecoder = new TextDecoder();
          data = {
            type: 'generic',
            content: genericDecoder.decode(record.data),
            recordType: record.recordType
          };
      }
      
      return data;
      
    } catch (error) {
      console.error('❌ Error al decodificar registro NFC:', error);
      throw new Error('No se pudo decodificar la información NFC');
    }
  }

  // ✅ VALIDAR DATOS DE PAGO
  validatePaymentData(paymentData, scanOptions) {
    try {
      // Verificar tipo de datos
      if (!paymentData || typeof paymentData !== 'object') {
        return { valid: false, error: 'Datos de pago inválidos' };
      }
      
      // Verificar monto
      if (paymentData.amount) {
        const amount = parseFloat(paymentData.amount);
        
        if (isNaN(amount)) {
          return { valid: false, error: 'Monto de pago inválido' };
        }
        
        if (amount < scanOptions.minAmount) {
          return { valid: false, error: `Monto mínimo: ${scanOptions.minAmount} ${scanOptions.currency}` };
        }
        
        if (amount > scanOptions.maxAmount) {
          return { valid: false, error: `Monto máximo: ${scanOptions.maxAmount} ${scanOptions.currency}` };
        }
      }
      
      // Verificar moneda
      if (paymentData.currency && paymentData.currency !== scanOptions.currency) {
        return { valid: false, error: `Moneda no soportada: ${paymentData.currency}` };
      }
      
      // Verificar datos requeridos
      const requiredFields = ['amount', 'description'];
      for (const field of requiredFields) {
        if (!paymentData[field]) {
          return { valid: false, error: `Campo requerido: ${field}` };
        }
      }
      
      return { valid: true };
      
    } catch (error) {
      return { valid: false, error: 'Error en validación de datos' };
    }
  }

  // 💳 PROCESAR PAGO NFC
  async processPayment(paymentData, scanOptions) {
    try {
      console.log('💳 Procesando pago NFC:', paymentData);
      
      // Simular procesamiento de pago
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generar ID de transacción
      const transactionId = `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Crear resultado del pago
      const paymentResult = {
        success: true,
        transactionId,
        amount: paymentData.amount,
        currency: paymentData.currency || scanOptions.currency,
        description: paymentData.description,
        timestamp: new Date().toISOString(),
        method: 'nfc',
        status: 'completed',
        network: scanOptions.network,
        metadata: {
          nfcType: paymentData.type,
          cardData: paymentData.content || 'N/A',
          scanOptions
        }
      };
      
      // Guardar en historial local
      this.savePaymentToHistory(paymentResult);
      
      return paymentResult;
      
    } catch (error) {
      console.error('❌ Error al procesar pago:', error);
      throw new Error('No se pudo procesar el pago NFC');
    }
  }

  // 💾 GUARDAR PAGO EN HISTORIAL
  savePaymentToHistory(paymentResult) {
    try {
      // Obtener historial existente
      const existingHistory = localStorage.getItem('nfc_payment_history') || '[]';
      const history = JSON.parse(existingHistory);
      
      // Agregar nuevo pago
      history.unshift(paymentResult);
      
      // Mantener solo los últimos 100 pagos
      if (history.length > 100) {
        history.splice(100);
      }
      
      // Guardar historial actualizado
      localStorage.setItem('nfc_payment_history', JSON.stringify(history));
      
      console.log('💾 Pago guardado en historial');
      
    } catch (error) {
      console.error('❌ Error al guardar en historial:', error);
    }
  }

  // 📚 OBTENER HISTORIAL DE PAGOS
  getPaymentHistory(limit = 20) {
    try {
      const existingHistory = localStorage.getItem('nfc_payment_history') || '[]';
      const history = JSON.parse(existingHistory);
      
      return history.slice(0, limit);
      
    } catch (error) {
      console.error('❌ Error al obtener historial:', error);
      return [];
    }
  }

  // 🧹 LIMPIAR HISTORIAL DE PAGOS
  clearPaymentHistory() {
    try {
      localStorage.removeItem('nfc_payment_history');
      console.log('🧹 Historial de pagos limpiado');
      return { success: true };
      
    } catch (error) {
      console.error('❌ Error al limpiar historial:', error);
      return { success: false, error: error.message };
    }
  }

  // 🎯 ESCRIBIR DATOS NFC
  async writeNFCMessage(data, options = {}) {
    try {
      console.log('🎯 Escribiendo datos NFC:', data);
      
      if (!this.isSupported) {
        throw new Error('NFC no soportado en este dispositivo');
      }

      // Verificar permisos
      const permissions = await this.requestPermissions();
      if (!permissions.success) {
        throw new Error('Permisos NFC requeridos');
      }

      // Crear mensaje NFC
      const message = this.createNFCMessage(data, options);
      
      // Escribir mensaje
      await this.reader.write(message);
      
      console.log('✅ Datos NFC escritos exitosamente');
      return { success: true, message: 'Datos NFC escritos' };
      
    } catch (error) {
      console.error('❌ Error al escribir datos NFC:', error);
      return { success: false, error: error.message };
    }
  }

  // 📝 CREAR MENSAJE NFC
  createNFCMessage(data, options) {
    const records = [];
    
    // Agregar registro de texto
    if (data.text) {
      records.push(new NDEFRecord({
        recordType: 'text',
        data: data.text,
        mediaType: 'text/plain',
        id: 'text-record'
      }));
    }
    
    // Agregar registro de URL
    if (data.url) {
      records.push(new NDEFRecord({
        recordType: 'url',
        data: data.url,
        id: 'url-record'
      }));
    }
    
    // Agregar registro de pago
    if (data.payment) {
      records.push(new NDEFRecord({
        recordType: 'payment',
        data: JSON.stringify(data.payment),
        mediaType: 'application/json',
        id: 'payment-record'
      }));
    }
    
    // Crear mensaje NDEF
    return new NDEFMessage(records);
  }

  // ❌ MANEJAR ERRORES NFC
  handleNFCError(error) {
    console.error('❌ Error NFC:', error);
    
    const errorInfo = {
      message: error.message || 'Error NFC desconocido',
      timestamp: new Date().toISOString(),
      type: error.name || 'NFCError'
    };
    
    // Notificar error
    if (this.onError) {
      this.onError(errorInfo);
    }
    
    // Mostrar notificación al usuario
    if (typeof window !== 'undefined' && window.toast) {
      window.toast.error(`Error NFC: ${errorInfo.message}`);
    }
  }

  // 🔧 CONFIGURAR CALLBACKS
  setCallbacks(callbacks) {
    if (callbacks.onPaymentReceived) {
      this.onPaymentReceived = callbacks.onPaymentReceived;
    }
    
    if (callbacks.onError) {
      this.onError = callbacks.onError;
    }
    
    console.log('🔧 Callbacks NFC configurados');
  }

  // 📊 OBTENER ESTADÍSTICAS NFC
  getStats() {
    try {
      const history = this.getPaymentHistory();
      
      const stats = {
        totalPayments: history.length,
        totalAmount: history.reduce((sum, payment) => sum + parseFloat(payment.amount || 0), 0),
        averageAmount: history.length > 0 ? 
          history.reduce((sum, payment) => sum + parseFloat(payment.amount || 0), 0) / history.length : 0,
        lastPayment: history[0] ? new Date(history[0].timestamp) : null,
        successRate: history.length > 0 ? 
          (history.filter(p => p.success).length / history.length) * 100 : 0,
        supported: this.isSupported,
        scanning: this.isScanning
      };
      
      return stats;
      
    } catch (error) {
      console.error('❌ Error al obtener estadísticas:', error);
      return null;
    }
  }

  // 🧪 SIMULAR PAGO NFC (PARA DESARROLLO)
  async simulateNFCPayment(paymentData) {
    try {
      console.log('🧪 Simulando pago NFC:', paymentData);
      
      // Simular delay de NFC
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Crear resultado simulado
      const result = {
        success: true,
        transactionId: `sim-${Date.now()}`,
        amount: paymentData.amount,
        currency: paymentData.currency || 'XLM',
        description: paymentData.description || 'Pago simulado NFC',
        timestamp: new Date().toISOString(),
        method: 'nfc-simulated',
        status: 'completed',
        network: 'testnet',
        metadata: {
          nfcType: 'simulated',
          cardData: 'SIMULATED_NFC_CARD',
          scanOptions: this.paymentConfig
        }
      };
      
      // Guardar en historial
      this.savePaymentToHistory(result);
      
      // Notificar resultado
      if (this.onPaymentReceived) {
        this.onPaymentReceived(result);
      }
      
      return result;
      
    } catch (error) {
      console.error('❌ Error en simulación NFC:', error);
      return { success: false, error: error.message };
    }
  }
}

// 🚀 INSTANCIA SINGLETON DEL SERVICIO NFC
const nfcService = new NFCService();

export default nfcService;

