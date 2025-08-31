# Despliegue del Contrato de Transporte en Soroban Testnet

## Descripción del Contrato

El `TransportContract` es un sistema inteligente de transporte que permite:

- **Registro de choferes** con verificación de identidad
- **Sistema de pagos** usando tokens de Stellar
- **Recompensas NFT** para pasajeros frecuentes
- **Gestión administrativa** del sistema

## Requisitos Previos

### 1. Instalar Soroban CLI

```powershell
# Ejecutar el script de instalación
.\install-soroban.ps1

# Reiniciar la terminal y verificar instalación
soroban --version
```

### 2. Obtener Fondos de Testnet

1. Ve a [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=testnet)
2. Crea 3 cuentas de prueba:
   - **Admin**: Para gestionar el contrato
   - **Passenger**: Para simular pasajeros
   - **Driver**: Para simular choferes
3. Guarda las claves secretas de cada cuenta

### 3. Generar Claves Secretas

Cada cuenta necesita una clave secreta válida de Stellar. Las claves secretas tienen este formato:
```
S... (56 caracteres)
```

## Pasos de Despliegue

### Paso 1: Instalar Soroban CLI

```powershell
.\install-soroban.ps1
```

### Paso 2: Desplegar el Contrato

```powershell
# Reemplaza las claves secretas con las reales de testnet
.\deploy-testnet.ps1 -AdminSecret "S...SECRET_KEY_ADMIN" -PassengerSecret "S...SECRET_KEY_PASSENGER" -DriverSecret "S...SECRET_KEY_DRIVER"
```

### Paso 3: Ejecutar Pruebas

```powershell
.\test-contract.ps1
```

## Estructura del Despliegue

El script de despliegue:

1. **Compila** el contrato usando `soroban contract build`
2. **Despliega** el contrato en testnet
3. **Crea** un token de prueba para pagos
4. **Inicializa** el contrato con configuración básica
5. **Genera** un script de pruebas automáticas

## Funciones del Contrato

### Funciones Públicas

- `initialize()`: Configuración inicial del contrato
- `registrar_chofer()`: Registra un nuevo chofer
- `pagar_viaje()`: Procesa el pago de un viaje
- `get_viajes_pasajero()`: Consulta viajes de un pasajero
- `get_reward_config()`: Obtiene configuración de recompensas

### Funciones de Administración

- `update_reward_config()`: Actualiza configuración de recompensas
- `get_admin()`: Obtiene la dirección del administrador

## Pruebas en Testnet

### Prueba 1: Registro de Chofer

```bash
soroban contract invoke --id CONTRACT_ID --identity testnet-driver --network testnet -- registrar_chofer --chofer-id "CHOFER001" --wallet-chofer DRIVER_ADDRESS
```

### Prueba 2: Consulta de Configuración

```bash
soroban contract invoke --id CONTRACT_ID --identity testnet-admin --network testnet -- get-reward-config
```

### Prueba 3: Pago de Viaje

```bash
soroban contract invoke --id CONTRACT_ID --identity testnet-passenger --network testnet -- pagar_viaje --pasajero PASSENGER_ADDRESS --chofer-id "CHOFER001" --monto 1000000
```

## Monitoreo y Debugging

### Ver Transacciones

- **Testnet Explorer**: [testnet.steexp.com](https://testnet.steexp.com)
- **Stellar Laboratory**: [laboratory.stellar.org](https://laboratory.stellar.org)

### Logs del Contrato

```bash
# Ver logs de transacciones
soroban logs --network testnet --contract-id CONTRACT_ID
```

## Solución de Problemas

### Error: "Contract not found"
- Verifica que el contrato se haya desplegado correctamente
- Confirma que estés usando la red correcta (testnet)

### Error: "Insufficient balance"
- Asegúrate de que las cuentas tengan fondos de testnet
- Usa el faucet para obtener más fondos

### Error: "Authentication required"
- Verifica que las claves secretas sean correctas
- Confirma que las identidades estén configuradas

## Recursos Adicionales

- [Documentación de Soroban](https://soroban.stellar.org/docs)
- [Stellar Laboratory](https://laboratory.stellar.org)
- [Testnet Faucet](https://laboratory.stellar.org/#account-creator?network=testnet)
- [Soroban Testnet](https://soroban-testnet.stellar.org)

## Notas Importantes

- **Testnet es solo para pruebas**: No uses fondos reales
- **Los contratos en testnet se pueden perder**: Hace respaldos de tu configuración
- **Las claves secretas son sensibles**: Nunca las compartas o subas a repositorios
- **El sistema de recompensas NFT está comentado**: Requiere un contrato NFT compatible

## Contacto y Soporte

Para problemas específicos del contrato o despliegue:
- Revisa los logs de error
- Consulta la documentación de Soroban
- Verifica la configuración de red e identidades

