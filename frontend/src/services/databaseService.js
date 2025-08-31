// 🗄️ SERVICIO DE BASE DE DATOS LOCAL PARA TRANSPORTAPP
// Implementación completa usando IndexedDB para almacenamiento persistente

class DatabaseService {
  constructor() {
    this.dbName = 'TransportAppDB';
    this.dbVersion = 1;
    this.db = null;
    this.isInitialized = false;
    
    // Estructura de la base de datos
    this.stores = {
      users: { keyPath: 'id', indexes: ['email', 'walletAddress', 'role'] },
      drivers: { keyPath: 'id', indexes: ['licenseNumber', 'walletAddress', 'status'] },
      rides: { keyPath: 'id', indexes: ['driverId', 'passengerId', 'status', 'date'] },
      payments: { keyPath: 'id', indexes: ['rideId', 'method', 'status', 'date'] },
      rewards: { keyPath: 'id', indexes: ['userId', 'type', 'status'] },
      transactions: { keyPath: 'id', indexes: ['type', 'status', 'date', 'walletAddress'] },
      settings: { keyPath: 'key', indexes: [] }
    };
    
    console.log('🗄️ Servicio de base de datos inicializado');
  }

  // 🚀 INICIALIZAR BASE DE DATOS
  async initialize() {
    try {
      console.log('🚀 Inicializando base de datos...');
      
      if (this.isInitialized) {
        console.log('✅ Base de datos ya inicializada');
        return { success: true };
      }

      // Verificar soporte de IndexedDB
      if (!window.indexedDB) {
        throw new Error('IndexedDB no está soportado en este navegador');
      }

      // Abrir conexión a la base de datos
      const request = indexedDB.open(this.dbName, this.dbVersion);
      
      return new Promise((resolve, reject) => {
        request.onerror = () => {
          console.error('❌ Error al abrir base de datos:', request.error);
          reject({ success: false, error: request.error.message });
        };

        request.onsuccess = () => {
          this.db = request.result;
          this.isInitialized = true;
          console.log('✅ Base de datos inicializada correctamente');
          resolve({ success: true });
        };

        request.onupgradeneeded = (event) => {
          console.log('🔄 Actualizando estructura de base de datos...');
          this.createStores(event.target.result);
        };
      });
      
    } catch (error) {
      console.error('❌ Error al inicializar base de datos:', error);
      return { success: false, error: error.message };
    }
  }

  // 🏗️ CREAR ALMACENES DE DATOS
  createStores(db) {
    try {
      console.log('🏗️ Creando almacenes de datos...');
      
      Object.entries(this.stores).forEach(([storeName, config]) => {
        // Crear almacén principal
        if (!db.objectStoreNames.contains(storeName)) {
          const store = db.createObjectStore(storeName, { keyPath: config.keyPath });
          
          // Crear índices
          config.indexes.forEach(indexName => {
            store.createIndex(indexName, indexName, { unique: false });
          });
          
          console.log(`✅ Almacén creado: ${storeName}`);
        }
      });
      
    } catch (error) {
      console.error('❌ Error al crear almacenes:', error);
      throw error;
    }
  }

  // 🔍 OPERACIONES CRUD GENÉRICAS

  // Crear registro
  async create(storeName, data) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      
      const request = store.add(data);
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          console.log(`✅ Registro creado en ${storeName}:`, data.id);
          resolve({ success: true, id: data.id });
        };
        
        request.onerror = () => {
          console.error(`❌ Error al crear en ${storeName}:`, request.error);
          reject({ success: false, error: request.error.message });
        };
      });
      
    } catch (error) {
      console.error(`❌ Error en create ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Leer registro por ID
  async read(storeName, id) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      
      const request = store.get(id);
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          const result = request.result;
          if (result) {
            resolve({ success: true, data: result });
          } else {
            reject({ success: false, error: 'Registro no encontrado' });
          }
        };
        
        request.onerror = () => {
          console.error(`❌ Error al leer de ${storeName}:`, request.error);
          reject({ success: false, error: request.error.message });
        };
      });
      
    } catch (error) {
      console.error(`❌ Error en read ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Actualizar registro
  async update(storeName, data) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      
      const request = store.put(data);
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          console.log(`✅ Registro actualizado en ${storeName}:`, data.id);
          resolve({ success: true, id: data.id });
        };
        
        request.onerror = () => {
          console.error(`❌ Error al actualizar en ${storeName}:`, request.error);
          reject({ success: false, error: request.error.message });
        };
      });
      
    } catch (error) {
      console.error(`❌ Error en update ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Eliminar registro
  async delete(storeName, id) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      
      const request = store.delete(id);
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          console.log(`✅ Registro eliminado de ${storeName}:`, id);
          resolve({ success: true });
        };
        
        request.onerror = () => {
          console.error(`❌ Error al eliminar de ${storeName}:`, request.error);
          reject({ success: false, error: request.error.message });
        };
      });
      
    } catch (error) {
      console.error(`❌ Error en delete ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Listar todos los registros
  async list(storeName, options = {}) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      
      const request = store.getAll();
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          let results = request.result;
          
          // Aplicar filtros
          if (options.filter) {
            results = results.filter(options.filter);
          }
          
          // Aplicar ordenamiento
          if (options.sortBy) {
            results.sort((a, b) => {
              if (a[options.sortBy] < b[options.sortBy]) return -1;
              if (a[options.sortBy] > b[options.sortBy]) return 1;
              return 0;
            });
          }
          
          // Aplicar paginación
          if (options.limit) {
            results = results.slice(0, options.limit);
          }
          
          resolve({ success: true, data: results, total: results.length });
        };
        
        request.onerror = () => {
          console.error(`❌ Error al listar de ${storeName}:`, request.error);
          reject({ success: false, error: request.error.message });
        };
      });
      
    } catch (error) {
      console.error(`❌ Error en list ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // 🔍 BÚSQUEDAS AVANZADAS

  // Buscar por índice
  async findByIndex(storeName, indexName, value) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const transaction = this.db.transaction([storeName], 'readonly');
      const store = transaction.objectStore(storeName);
      const index = store.index(indexName);
      
      const request = index.getAll(value);
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          resolve({ success: true, data: request.result });
        };
        
        request.onerror = () => {
          console.error(`❌ Error en búsqueda por índice ${indexName}:`, request.error);
          reject({ success: false, error: request.error.message });
        };
      });
      
    } catch (error) {
      console.error(`❌ Error en findByIndex ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Búsqueda de texto
  async search(storeName, searchTerm, fields = []) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const allData = await this.list(storeName);
      if (!allData.success) return allData;

      const results = allData.data.filter(item => {
        return fields.some(field => {
          const value = item[field];
          if (typeof value === 'string') {
            return value.toLowerCase().includes(searchTerm.toLowerCase());
          }
          return false;
        });
      });

      return { success: true, data: results, total: results.length };
      
    } catch (error) {
      console.error(`❌ Error en search ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // 📊 OPERACIONES ESPECÍFICAS PARA TRANSPORTAPP

  // Usuarios
  async createUser(userData) {
    const user = {
      id: userData.id || `user-${Date.now()}`,
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'active'
    };
    
    return await this.create('users', user);
  }

  async getUserByEmail(email) {
    const users = await this.findByIndex('users', 'email', email);
    return users.data.length > 0 ? users.data[0] : null;
  }

  async updateUserProfile(userId, updates) {
    const user = await this.read('users', userId);
    if (!user.success) return user;
    
    const updatedUser = {
      ...user.data,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    return await this.update('users', updatedUser);
  }

  // Choferes
  async createDriver(driverData) {
    const driver = {
      id: driverData.id || `driver-${Date.now()}`,
      ...driverData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'pending',
      verificationStatus: 'pending'
    };
    
    return await this.create('drivers', driver);
  }

  async getDriversByStatus(status) {
    return await this.findByIndex('drivers', 'status', status);
  }

  async verifyDriver(driverId) {
    const driver = await this.read('drivers', driverId);
    if (!driver.success) return driver;
    
    const updatedDriver = {
      ...driver.data,
      status: 'verified',
      verificationStatus: 'verified',
      verifiedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    return await this.update('drivers', updatedDriver);
  }

  // Viajes
  async createRide(rideData) {
    const ride = {
      id: rideData.id || `ride-${Date.now()}`,
      ...rideData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'pending'
    };
    
    return await this.create('rides', ride);
  }

  async updateRideStatus(rideId, status) {
    const ride = await this.read('rides', rideId);
    if (!ride.success) return ride;
    
    const updatedRide = {
      ...ride.data,
      status,
      updatedAt: new Date().toISOString()
    };
    
    return await this.update('rides', updatedRide);
  }

  async getRidesByUser(userId, role = 'passenger') {
    const indexName = role === 'driver' ? 'driverId' : 'passengerId';
    return await this.findByIndex('rides', indexName, userId);
  }

  // Pagos
  async createPayment(paymentData) {
    const payment = {
      id: paymentData.id || `payment-${Date.now()}`,
      ...paymentData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'pending'
    };
    
    return await this.create('payments', payment);
  }

  async processPayment(paymentId, transactionHash) {
    const payment = await this.read('payments', paymentId);
    if (!payment.success) return payment;
    
    const updatedPayment = {
      ...payment.data,
      status: 'completed',
      transactionHash,
      completedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    return await this.update('payments', updatedPayment);
  }

  // Recompensas
  async createReward(rewardData) {
    const reward = {
      id: rewardData.id || `reward-${Date.now()}`,
      ...rewardData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'pending'
    };
    
    return await this.create('rewards', reward);
  }

  async claimReward(rewardId) {
    const reward = await this.read('rewards', rewardId);
    if (!reward.success) return reward;
    
    const updatedReward = {
      ...reward.data,
      status: 'claimed',
      claimedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    return await this.update('rewards', updatedReward);
  }

  // Transacciones blockchain
  async createTransaction(transactionData) {
    const transaction = {
      id: transactionData.id || `tx-${Date.now()}`,
      ...transactionData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'pending'
    };
    
    return await this.create('transactions', transaction);
  }

  async updateTransactionStatus(transactionId, status, hash = null) {
    const transaction = await this.read('transactions', transactionId);
    if (!transaction.success) return transaction;
    
    const updatedTransaction = {
      ...transaction.data,
      status,
      hash: hash || transaction.data.hash,
      updatedAt: new Date().toISOString()
    };
    
    if (status === 'completed') {
      updatedTransaction.completedAt = new Date().toISOString();
    }
    
    return await this.update('transactions', updatedTransaction);
  }

  // Configuraciones
  async getSetting(key, defaultValue = null) {
    try {
      const setting = await this.read('settings', key);
      return setting.success ? setting.data.value : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  async setSetting(key, value) {
    const setting = {
      key,
      value,
      updatedAt: new Date().toISOString()
    };
    
    return await this.update('settings', setting);
  }

  // 📈 ESTADÍSTICAS Y REPORTES

  async getStats() {
    try {
      const stats = {};
      
      // Estadísticas de usuarios
      const users = await this.list('users');
      stats.totalUsers = users.success ? users.data.length : 0;
      
      // Estadísticas de choferes
      const drivers = await this.list('drivers');
      stats.totalDrivers = drivers.success ? drivers.data.length : 0;
      stats.verifiedDrivers = drivers.success ? 
        drivers.data.filter(d => d.status === 'verified').length : 0;
      
      // Estadísticas de viajes
      const rides = await this.list('rides');
      stats.totalRides = rides.success ? rides.data.length : 0;
      stats.completedRides = rides.success ? 
        rides.data.filter(r => r.status === 'completed').length : 0;
      
      // Estadísticas de pagos
      const payments = await this.list('payments');
      stats.totalPayments = payments.success ? payments.data.length : 0;
      stats.totalRevenue = payments.success ? 
        payments.data
          .filter(p => p.status === 'completed')
          .reduce((sum, p) => sum + parseFloat(p.amount || 0), 0) : 0;
      
      // Estadísticas de recompensas
      const rewards = await this.list('rewards');
      stats.totalRewards = rewards.success ? rewards.data.length : 0;
      stats.claimedRewards = rewards.success ? 
        rewards.data.filter(r => r.status === 'claimed').length : 0;
      
      return { success: true, stats };
      
    } catch (error) {
      console.error('❌ Error al obtener estadísticas:', error);
      return { success: false, error: error.message };
    }
  }

  // 🧹 MANTENIMIENTO DE BASE DE DATOS

  async clearStore(storeName) {
    try {
      if (!this.isInitialized) {
        await this.initialize();
      }

      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      
      const request = store.clear();
      
      return new Promise((resolve, reject) => {
        request.onsuccess = () => {
          console.log(`🧹 Almacén ${storeName} limpiado`);
          resolve({ success: true });
        };
        
        request.onerror = () => {
          console.error(`❌ Error al limpiar ${storeName}:`, request.error);
          reject({ success: false, error: request.error.message });
        };
      });
      
    } catch (error) {
      console.error(`❌ Error en clearStore ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  async exportData(storeName) {
    try {
      const data = await this.list(storeName);
      if (!data.success) return data;
      
      const exportData = {
        store: storeName,
        timestamp: new Date().toISOString(),
        count: data.data.length,
        data: data.data
      };
      
      return { success: true, export: exportData };
      
    } catch (error) {
      console.error(`❌ Error en exportData ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  async importData(storeName, importData) {
    try {
      if (!importData.data || !Array.isArray(importData.data)) {
        throw new Error('Datos de importación inválidos');
      }
      
      let successCount = 0;
      let errorCount = 0;
      
      for (const item of importData.data) {
        try {
          await this.update(storeName, item);
          successCount++;
        } catch (error) {
          errorCount++;
          console.warn(`⚠️ Error al importar item:`, error);
        }
      }
      
      return {
        success: true,
        imported: successCount,
        errors: errorCount,
        total: importData.data.length
      };
      
    } catch (error) {
      console.error(`❌ Error en importData ${storeName}:`, error);
      return { success: false, error: error.message };
    }
  }

  // 🔄 CERRAR CONEXIÓN
  close() {
    if (this.db) {
      this.db.close();
      this.db = null;
      this.isInitialized = false;
      console.log('🔒 Conexión a base de datos cerrada');
    }
  }
}

// 🚀 INSTANCIA SINGLETON DEL SERVICIO DE BASE DE DATOS
const databaseService = new DatabaseService();

export default databaseService;

