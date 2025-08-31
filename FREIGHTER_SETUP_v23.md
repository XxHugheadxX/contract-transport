# Configuración de Freighter Wallet para Soroban CLI v23+

## 🚀 **¡Importante! Cambios en la Versión 23+**

**Soroban CLI ha cambiado significativamente** en la versión 23+. La sintaxis es más simple y directa.

### ✅ **Cambios Principales:**
- **`--identity`** → **`--source`**
- **`soroban config identity`** → **`soroban keys`**
- **`soroban config network`** → **Ya no es necesario**
- **Las redes se configuran automáticamente**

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

## 🔗 **Paso 3: Conectar con Soroban CLI v23+**

1. En Freighter, ve a **Settings** (⚙️)
2. Busca la sección **Developer**
3. Haz clic en **"Connect to Soroban CLI"**
4. **Copia la clave secreta** que aparece
5. **IMPORTANTE**: Esta clave es solo para testnet

## 💻 **Paso 4: Configurar en Soroban CLI v23+**

**NUEVA SINTAXIS** para la versión 23+:

```powershell
# Agregar Freighter como identidad (NUEVA SINTAXIS)
soroban keys add freighter --secret-key 'TU_CLAVE_SECRETA_AQUI'

# Verificar que se agregó correctamente
soroban keys list

# Ver tu dirección
soroban keys show freighter
```

## 🧪 **Paso 5: Probar tu Contrato**

Usa el script actualizado para v23+:

```powershell
# Ejecutar el script de configuración
.\test-with-freighter-v23.ps1 -ContractId "ID_DE_TU_CONTRATO"

# O ejecutar pruebas rápidas
.\freighter-tests-v23.ps1
```

## 📱 **Funciones que Puedes Probar (v23+)**

### **🔍 Consultas (No requieren fondos):**
```bash
# Obtener configuración del contrato
soroban contract invoke --id CONTRACT_ID --source freighter --network testnet -- get-reward-config

# Obtener admin del contrato
soroban contract invoke --id CONTRACT_ID --source freighter --network testnet -- get-admin

# Obtener tus viajes
soroban contract invoke --id CONTRACT_ID --source freighter --network testnet -- get-viajes-pasajero --pasajero TU_DIRECCION
```

### **💰 Transacciones (Requieren fondos):**
```bash
# Registrar chofer
soroban contract invoke --id CONTRACT_ID --source freighter --network testnet -- registrar-chofer --chofer-id "TU_ID" --wallet-chofer TU_DIRECCION

# Pagar viaje
soroban contract invoke --id CONTRACT_ID --source freighter --network testnet -- pagar_viaje --pasajero TU_DIRECCION --chofer-id "ID_CHOFER" --monto 1000000
```

## 🔄 **Comparación de Sintaxis**

| **Versión Anterior** | **Versión 23+** |
|----------------------|------------------|
| `--identity` | `--source` |
| `soroban config identity add` | `soroban keys add` |
| `soroban config identity list` | `soroban keys list` |
| `soroban config network add` | **No necesario** |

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

## 🆘 **Solución de Problemas (v23+)**

### **Error: "Identity not found"**
```bash
# Verificar identidades configuradas (NUEVA SINTAXIS)
soroban keys list

# Si freighter no aparece, configúralo de nuevo
soroban keys add freighter --secret-key 'TU_CLAVE'
```

### **Error: "Insufficient balance"**
- Asegúrate de tener fondos en testnet
- Usa el faucet para obtener más fondos

### **Error: "Network not found"**
- **Ya no es necesario** configurar redes en v23+
- Las redes se configuran automáticamente

## 🎯 **Flujo de Prueba Recomendado (v23+)**

1. **Configura Freighter** con `soroban keys add freighter --secret-key 'TU_CLAVE'`
2. **Obtén fondos** de testnet
3. **Ejecuta consultas** (no requieren fondos)
4. **Prueba transacciones** (requieren fondos)
5. **Verifica resultados** en el explorer

## 🔐 **Seguridad**

- **Testnet es seguro**: No hay fondos reales en riesgo
- **Claves de testnet**: Solo se usan para pruebas
- **Freighter**: Maneja las claves de forma segura
- **Nunca compartas**: Tu clave secreta, incluso de testnet

## 📚 **Recursos Adicionales (v23+)**

- [Documentación de Freighter](https://docs.freighter.app)
- [Guía de Soroban CLI v23+](https://developers.stellar.org/docs/tools/developer-tools/cli/stellar-cli)
- [Stellar Laboratory](https://laboratory.stellar.org)
- [Testnet Explorer](https://testnet.steexp.com)

## 🎉 **¡Listo para Probar con la Nueva Versión!**

Con Freighter configurado y la nueva sintaxis de Soroban CLI v23+, tienes la mejor experiencia posible para probar tu contrato de transporte en testnet. La nueva versión es más simple y directa.


