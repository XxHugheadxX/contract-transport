import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaWifi, 
  FaCreditCard, 
  FaWallet, 
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaQrcode,
  FaMobile,
  FaCar
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const PaymentContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding: var(--spacing-8) var(--spacing-6);
`;

const PaymentContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: var(--spacing-12);
`;

const PageTitle = styled.h1`
  font-size: var(--font-size-4xl);
  color: var(--gray-900);
  margin-bottom: var(--spacing-4);
`;

const PageSubtitle = styled.p`
  font-size: var(--font-size-lg);
  color: var(--gray-600);
  max-width: 600px;
  margin: 0 auto;
`;

const PaymentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-8);
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PaymentCard = styled(motion.div)`
  background: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-100);
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-6);
  padding-bottom: var(--spacing-4);
  border-bottom: 2px solid var(--gray-100);
`;

const CardIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: var(--font-size-xl);
`;

const CardTitle = styled.h2`
  font-size: var(--font-size-2xl);
  color: var(--gray-900);
`;

const PaymentForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

const Label = styled.label`
  font-weight: var(--font-weight-medium);
  color: var(--gray-700);
  font-size: var(--font-size-sm);
`;

const Input = styled.input`
  padding: var(--spacing-3);
  border: 2px solid var(--gray-200);
  border-radius: var(--border-radius);
  font-size: var(--font-size-base);
  transition: all var(--transition-fast);
  
  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
  
  &::placeholder {
    color: var(--gray-400);
  }
`;

const Select = styled.select`
  padding: var(--spacing-3);
  border: 2px solid var(--gray-200);
  border-radius: var(--border-radius);
  font-size: var(--font-size-base);
  background: white;
  cursor: pointer;
  transition: all var(--transition-fast);
  
  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const Button = styled.button`
  background: var(--primary);
  color: white;
  border: none;
  padding: var(--spacing-4);
  border-radius: var(--border-radius-lg);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  
  &:hover:not(:disabled) {
    background: var(--primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &.secondary {
    background: var(--gray-200);
    color: var(--gray-700);
    
    &:hover:not(:disabled) {
      background: var(--gray-300);
    }
  }
`;

const NFCSection = styled.div`
  text-align: center;
  padding: var(--spacing-8);
  border: 2px dashed var(--gray-300);
  border-radius: var(--border-radius-xl);
  margin-top: var(--spacing-6);
`;

const NFCIcon = styled.div`
  font-size: var(--font-size-5xl);
  color: var(--primary);
  margin-bottom: var(--spacing-4);
`;

const NFCText = styled.p`
  color: var(--gray-600);
  margin-bottom: var(--spacing-4);
`;

const PaymentStatus = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  border-radius: var(--border-radius-lg);
  margin-top: var(--spacing-4);
  font-weight: var(--font-weight-medium);
  
  &.success {
    background: var(--success);
    color: white;
  }
  
  &.error {
    background: var(--error);
    color: white;
  }
  
  &.processing {
    background: var(--info);
    color: white;
  }
`;

const PaymentHistory = styled.div`
  margin-top: var(--spacing-8);
`;

const HistoryTitle = styled.h3`
  font-size: var(--font-size-xl);
  color: var(--gray-900);
  margin-bottom: var(--spacing-4);
`;

const HistoryItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-3);
  background: var(--gray-50);
  border-radius: var(--border-radius);
  margin-bottom: var(--spacing-2);
`;

const HistoryInfo = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
`;

const HistoryAmount = styled.span`
  font-weight: var(--font-weight-semibold);
  color: var(--primary);
`;

const Payment = () => {
  const [paymentData, setPaymentData] = useState({
    amount: '',
    driverId: '',
    paymentMethod: 'nfc',
    description: ''
  });
  
  const [paymentStatus, setPaymentStatus] = useState('idle');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentHistory, setPaymentHistory] = useState([
    {
      id: 1,
      amount: 25.50,
      driverId: 'chofer001',
      status: 'completed',
      date: '2024-01-15 14:30'
    },
    {
      id: 2,
      amount: 18.75,
      driverId: 'chofer002',
      status: 'completed',
      date: '2024-01-14 16:45'
    }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNFCPayment = async () => {
    if (!paymentData.amount || !paymentData.driverId) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      // Simular pago NFC
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simular éxito del pago
      setPaymentStatus('success');
      
      // Agregar a historial
      const newPayment = {
        id: Date.now(),
        amount: parseFloat(paymentData.amount),
        driverId: paymentData.driverId,
        status: 'completed',
        date: new Date().toLocaleString()
      };
      
      setPaymentHistory(prev => [newPayment, ...prev]);
      
      // Limpiar formulario
      setPaymentData({
        amount: '',
        driverId: '',
        paymentMethod: 'nfc',
        description: ''
      });
      
      toast.success('Pago realizado exitosamente');
      
    } catch (error) {
      setPaymentStatus('error');
      toast.error('Error al procesar el pago');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCardPayment = async () => {
    if (!paymentData.amount || !paymentData.driverId) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      // Simular pago con tarjeta
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setPaymentStatus('success');
      
      const newPayment = {
        id: Date.now(),
        amount: parseFloat(paymentData.amount),
        driverId: paymentData.driverId,
        status: 'completed',
        date: new Date().toLocaleString()
      };
      
      setPaymentHistory(prev => [newPayment, ...prev]);
      
      setPaymentData({
        amount: '',
        driverId: '',
        paymentMethod: 'card',
        description: ''
      });
      
      toast.success('Pago con tarjeta realizado exitosamente');
      
    } catch (error) {
      setPaymentStatus('error');
      toast.error('Error al procesar el pago con tarjeta');
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusIcon = () => {
    switch (paymentStatus) {
      case 'success':
        return <FaCheckCircle />;
      case 'error':
        return <FaTimesCircle />;
      case 'processing':
        return <FaSpinner className="spin" />;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (paymentStatus) {
      case 'success':
        return 'Pago Completado Exitosamente';
      case 'error':
        return 'Error en el Pago';
      case 'processing':
        return 'Procesando Pago...';
      default:
        return '';
    }
  };

  return (
    <PaymentContainer>
      <PaymentContent>
        <PageHeader>
          <PageTitle>Pagos NFC y Tarjeta</PageTitle>
          <PageSubtitle>
            Realiza pagos instantáneos usando tecnología NFC o tarjeta de crédito/débito
          </PageSubtitle>
        </PageHeader>

        <PaymentGrid>
          {/* Formulario de Pago */}
          <PaymentCard
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <CardHeader>
              <CardIcon>
                <FaCreditCard />
              </CardIcon>
              <CardTitle>Información del Pago</CardTitle>
            </CardHeader>

            <PaymentForm>
              <FormGroup>
                <Label>Monto a Pagar</Label>
                <Input
                  type="number"
                  name="amount"
                  value={paymentData.amount}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
              </FormGroup>

              <FormGroup>
                <Label>ID del Chofer</Label>
                <Input
                  type="text"
                  name="driverId"
                  value={paymentData.driverId}
                  onChange={handleInputChange}
                  placeholder="chofer001"
                />
              </FormGroup>

              <FormGroup>
                <Label>Método de Pago</Label>
                <Select
                  name="paymentMethod"
                  value={paymentData.paymentMethod}
                  onChange={handleInputChange}
                >
                  <option value="nfc">NFC (Recomendado)</option>
                  <option value="card">Tarjeta de Crédito/Débito</option>
                </Select>
              </FormGroup>

              <FormGroup>
                <Label>Descripción (Opcional)</Label>
                <Input
                  type="text"
                  name="description"
                  value={paymentData.description}
                  onChange={handleInputChange}
                  placeholder="Viaje desde..."
                />
              </FormGroup>

              <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
                <Button
                  type="button"
                  onClick={handleNFCPayment}
                  disabled={isProcessing || paymentData.paymentMethod !== 'nfc'}
                  style={{ flex: 1 }}
                >
                  {isProcessing ? (
                    <>
                      <FaSpinner className="spin" />
                      Procesando...
                    </>
                  ) : (
                    <>
                                        <FaWifi />
                  Pagar con NFC
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  onClick={handleCardPayment}
                  disabled={isProcessing || paymentData.paymentMethod !== 'card'}
                  style={{ flex: 1 }}
                  className="secondary"
                >
                  {isProcessing ? (
                    <>
                      <FaSpinner className="spin" />
                      Procesando...
                    </>
                  ) : (
                    <>
                      <FaCreditCard />
                      Pagar con Tarjeta
                    </>
                  )}
                </Button>
              </div>

              {paymentStatus !== 'idle' && (
                <PaymentStatus className={paymentStatus}>
                  {getStatusIcon()}
                  {getStatusText()}
                </PaymentStatus>
              )}
            </PaymentForm>
          </PaymentCard>

          {/* Sección NFC */}
          <PaymentCard
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CardHeader>
              <CardIcon>
                <FaWifi />
              </CardIcon>
              <CardTitle>Pago con NFC</CardTitle>
            </CardHeader>

            <NFCSection>
                          <NFCIcon>
              <FaWifi />
            </NFCIcon>
              <NFCText>
                Para pagar con NFC, simplemente acerca tu smartphone al dispositivo del chofer
              </NFCText>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                <Button
                  type="button"
                  onClick={handleNFCPayment}
                  disabled={isProcessing}
                  style={{ width: '100%' }}
                >
                  <FaMobile />
                  Activar NFC
                </Button>
                
                <Button
                  type="button"
                  className="secondary"
                  style={{ width: '100%' }}
                >
                  <FaQrcode />
                  Mostrar QR
                </Button>
              </div>
            </NFCSection>

            <div style={{ marginTop: 'var(--spacing-6)' }}>
              <h4 style={{ marginBottom: 'var(--spacing-3)', color: 'var(--gray-700)' }}>
                Ventajas del Pago NFC:
              </h4>
              <ul style={{ color: 'var(--gray-600)', lineHeight: 1.6 }}>
                <li>✅ Pagos instantáneos</li>
                <li>✅ Sin necesidad de efectivo</li>
                <li>✅ Seguridad blockchain</li>
                <li>✅ Historial completo</li>
              </ul>
            </div>
          </PaymentCard>
        </PaymentGrid>

        {/* Historial de Pagos */}
        <PaymentHistory>
          <HistoryTitle>Historial de Pagos</HistoryTitle>
          {paymentHistory.map(payment => (
            <HistoryItem key={payment.id}>
              <HistoryInfo>
                <FaCar style={{ color: 'var(--primary)' }} />
                <div>
                  <div>Chofer: {payment.driverId}</div>
                  <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gray-500)' }}>
                    {payment.date}
                  </div>
                </div>
              </HistoryInfo>
              <HistoryAmount>${payment.amount.toFixed(2)}</HistoryAmount>
            </HistoryItem>
          ))}
        </PaymentHistory>
      </PaymentContent>
    </PaymentContainer>
  );
};

export default Payment;
