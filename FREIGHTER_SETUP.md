# Configuración de Freighter Wallet para Probar tu Contrato

## 🚀 ¿Por qué Freighter es Perfecto?

**Freighter** es la wallet oficial recomendada para Stellar y Soroban. Tiene integración nativa con el CLI de Soroban, lo que hace que las pruebas sean mucho más fáciles y seguras.

### ✅ **Ventajas de Freighter:**
- **Integración nativa** con Soroban CLI
- **Interfaz web** fácil de usar
- **Soporte completo** para testnet
- **Gestión segura** de claves
- **Transacciones firmadas** automáticamente
- **Desarrollado por** la Fundación Stellar

## 🔧 **Paso 1: Instalar Freighter**

1. Ve a [freighter.app](https://www.freighter.app)
2. Haz clic en "Get Freighter"
3. Instala la extensión en tu navegador
4. Crea una nueva wallet o importa una existente

## 🌐 **Paso 2: Configurar Testnet**

1. **Abre Freighter** en tu navegador
2. **Cambia a TESTNET**:
   - Haz clic en el nombre de la red (probablemente "PUBLIC")
   - Selecciona "TESTNET"
3. **Verifica** que estés en testnet (debe mostrar "TESTNET" en la parte superior)

## 🔗 **Paso 3: Conectar con Soroban CLI**

1. En Freighter, ve a **Settings** (⚙️)
2. Busca la sección **Developer**
3. Haz clic en **"Connect to Soroban CLI"**
4. **Copia la clave secreta** que aparece
5. **IMPORTANTE**: Esta clave es solo para testnet, nunca la uses en mainnet

## 💻 **Paso 4: Configurar en Soroban CLI**

Una vez que tengas la clave secreta de Freighter, ejecuta:

```powershell
# Agregar Freighter como identidad
soroban config identity add --global freighter --secret-key 'TU_CLAVE_SECRETA_AQUI'

# Verificar que se agregó correctamente
soroban config identity list --global
```

## 🧪 **Paso 5: Probar tu Contrato**

Ahora puedes usar el script específico para Freighter:

```powershell
# Ejecutar el script de configuración
.\test-with-freighter.ps1 -ContractId "ID_DE_TU_CONTRATO"

# O ejecutar pruebas rápidas
.\freighter-tests.ps1
```

## 📱 **Funciones que Puedes Probar**

### **🔍 Consultas (No requieren fondos):**
```bash
# Obtener configuración del contrato
soroban contract invoke --id CONTRACT_ID --identity freighter --network testnet -- get-reward-config

# Obtener admin del contrato
soroban contract invoke --id CONTRACT_ID --identity freighter --network testnet -- get-admin

# Obtener tus viajes
soroban contract invoke --id CONTRACT_ID --identity freighter --network testnet -- get-viajes-pasajero --pasajero TU_DIRECCION
```

### **💰 Transacciones (Requieren fondos):**
```bash
# Registrar chofer
soroban contract invoke --id CONTRACT_ID --identity freighter --network testnet -- registrar-chofer --chofer-id "TU_ID" --wallet-chofer TU_DIRECCION

# Pagar viaje
soroban contract invoke --id CONTRACT_ID --identity freighter --network testnet -- pagar_viaje --pasajero TU_DIRECCION --chofer-id "ID_CHOFER" --monto 1000000
```

## 💰 **Obtener Fondos de Testnet**

Si tu wallet de Freighter no tiene fondos en testnet:

1. **Copia tu dirección pública** de Freighter
2. Ve a [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=testnet)
3. **Pega tu dirección** en el campo "Account ID"
4. Haz clic en **"Create Account"**
5. **Confirma** la transacción en Freighter

## 🔍 **Verificar Transacciones**

- **Testnet Explorer**: [testnet.steexp.com](https://testnet.steexp.com)
- **Stellar Laboratory**: [laboratory.stellar.org](https://laboratory.stellar.org)
- **Freighter**: En la pestaña "Activity" de tu wallet

## 🆘 **Solución de Problemas**

### **Error: "Identity not found"**
```bash
# Verificar identidades configuradas
soroban config identity list --global

# Si freighter no aparece, configúralo de nuevo
soroban config identity add --global freighter --secret-key 'TU_CLAVE'
```

### **Error: "Insufficient balance"**
- Asegúrate de tener fondos en testnet
- Usa el faucet para obtener más fondos

### **Error: "Network not found"**
```bash
# Agregar red de testnet
soroban config network add --global testnet
```

## 🎯 **Flujo de Prueba Recomendado**

1. **Configura Freighter** con Soroban CLI
2. **Obtén fondos** de testnet
3. **Ejecuta consultas** (no requieren fondos)
4. **Prueba transacciones** (requieren fondos)
5. **Verifica resultados** en el explorer

## 🔐 **Seguridad**

- **Testnet es seguro**: No hay fondos reales en riesgo
- **Claves de testnet**: Solo se usan para pruebas
- **Freighter**: Maneja las claves de forma segura
- **Nunca compartas**: Tu clave secreta, incluso de testnet

## 📚 **Recursos Adicionales**

- [Documentación de Freighter](https://docs.freighter.app)
- [Guía de Soroban CLI](https://soroban.stellar.org/docs/getting-started/soroban-cli)
- [Stellar Laboratory](https://laboratory.stellar.org)
- [Testnet Explorer](https://testnet.steexp.com)

## 🎉 **¡Listo para Probar!**

Con Freighter configurado, tienes la mejor experiencia posible para probar tu contrato de transporte en testnet. La integración nativa hace que todo sea más fluido y seguro.


