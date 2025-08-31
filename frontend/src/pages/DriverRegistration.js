import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaCar, 
  FaUser, 
  FaIdCard, 
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaTimesCircle
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const RegistrationContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding: var(--spacing-8) var(--spacing-6);
`;

const RegistrationContent = styled.div`
  max-width: 800px;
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

const RegistrationForm = styled(motion.form)`
  background: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-8);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-100);
`;

const FormSection = styled.div`
  margin-bottom: var(--spacing-8);
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h2`
  font-size: var(--font-size-xl);
  color: var(--gray-900);
  margin-bottom: var(--spacing-4);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  padding-bottom: var(--spacing-2);
  border-bottom: 2px solid var(--gray-100);
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4);
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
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
  
  &.error {
    border-color: var(--error);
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

const TextArea = styled.textarea`
  padding: var(--spacing-3);
  border: 2px solid var(--gray-200);
  border-radius: var(--border-radius);
  font-size: var(--font-size-base);
  resize: vertical;
  min-height: 100px;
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
  width: 100%;
  
  &:hover:not(:disabled) {
    background: var(--primary-dark);
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const SuccessMessage = styled.div`
  background: var(--success);
  color: white;
  padding: var(--spacing-4);
  border-radius: var(--border-radius-lg);
  text-align: center;
  margin-top: var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
`;

const ErrorMessage = styled.div`
  background: var(--error);
  color: white;
  padding: var(--spacing-4);
  border-radius: var(--border-radius-lg);
  text-align: center;
  margin-top: var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
`;

const DriverRegistration = () => {
  const [formData, setFormData] = useState({
    driverId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    licenseNumber: '',
    vehicleType: '',
    vehicleModel: '',
    vehicleYear: '',
    address: '',
    experience: '',
    walletAddress: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.driverId || !formData.firstName || !formData.lastName) {
      toast.error('Por favor completa los campos obligatorios');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('processing');

    try {
      // Simular envío al contrato
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus('success');
      toast.success('Chofer registrado exitosamente');
      
      // Limpiar formulario
      setFormData({
        driverId: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        licenseNumber: '',
        vehicleType: '',
        vehicleModel: '',
        vehicleYear: '',
        address: '',
        experience: '',
        walletAddress: ''
      });
      
    } catch (error) {
      setSubmitStatus('error');
      toast.error('Error al registrar el chofer');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <RegistrationContainer>
      <RegistrationContent>
        <PageHeader>
          <PageTitle>Registro de Choferes</PageTitle>
          <PageSubtitle>
            Registra nuevos choferes en el sistema de transporte inteligente
          </PageSubtitle>
        </PageHeader>

        <RegistrationForm
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
        >
          {/* Información Personal */}
          <FormSection>
            <SectionTitle>
              <FaUser />
              Información Personal
            </SectionTitle>
            
            <FormGrid>
              <FormGroup>
                <Label>ID del Chofer *</Label>
                <Input
                  type="text"
                  name="driverId"
                  value={formData.driverId}
                  onChange={handleInputChange}
                  placeholder="chofer001"
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Nombre *</Label>
                <Input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Juan"
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Apellido *</Label>
                <Input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Pérez"
                  required
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Email</Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="juan.perez@email.com"
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Teléfono</Label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 234 567 8900"
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Dirección</Label>
                <Input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Calle Principal"
                />
              </FormGroup>
            </FormGrid>
          </FormSection>

          {/* Información del Vehículo */}
          <FormSection>
            <SectionTitle>
              <FaCar />
              Información del Vehículo
            </SectionTitle>
            
            <FormGrid>
              <FormGroup>
                <Label>Tipo de Vehículo</Label>
                <Select
                  name="vehicleType"
                  value={formData.vehicleType}
                  onChange={handleInputChange}
                >
                  <option value="">Seleccionar tipo</option>
                  <option value="sedan">Sedán</option>
                  <option value="suv">SUV</option>
                  <option value="van">Van</option>
                  <option value="motorcycle">Motocicleta</option>
                </Select>
              </FormGroup>
              
              <FormGroup>
                <Label>Modelo del Vehículo</Label>
                <Input
                  type="text"
                  name="vehicleModel"
                  value={formData.vehicleModel}
                  onChange={handleInputChange}
                  placeholder="Toyota Camry"
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Año del Vehículo</Label>
                <Input
                  type="number"
                  name="vehicleYear"
                  value={formData.vehicleYear}
                  onChange={handleInputChange}
                  placeholder="2020"
                  min="1990"
                  max="2024"
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Número de Licencia</Label>
                <Input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleInputChange}
                  placeholder="DL123456789"
                />
              </FormGroup>
            </FormGrid>
          </FormSection>

          {/* Información Adicional */}
          <FormSection>
            <SectionTitle>
              <FaIdCard />
              Información Adicional
            </SectionTitle>
            
            <FormGrid>
              <FormGroup>
                <Label>Años de Experiencia</Label>
                <Input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  placeholder="5"
                  min="0"
                  max="50"
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Dirección de Wallet</Label>
                <Input
                  type="text"
                  name="walletAddress"
                  value={formData.walletAddress}
                  onChange={handleInputChange}
                  placeholder="GBGM23CZ7QJWQNX7KGDDVWU7EZEQRPRG6DEN7IZUYBA3ZMNH6K2EHJ7A"
                />
              </FormGroup>
            </FormGrid>
            
            <FormGroup style={{ marginTop: 'var(--spacing-4)' }}>
              <Label>Notas Adicionales</Label>
              <TextArea
                name="notes"
                placeholder="Información adicional sobre el chofer..."
                rows="3"
              />
            </FormGroup>
          </FormSection>

          {/* Botón de Envío */}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <FaCheckCircle />
                Registrando...
              </>
            ) : (
              <>
                <FaCar />
                Registrar Chofer
              </>
            )}
          </Button>

          {/* Mensajes de Estado */}
          {submitStatus === 'success' && (
            <SuccessMessage>
              <FaCheckCircle />
              ¡Chofer registrado exitosamente en el blockchain!
            </SuccessMessage>
          )}

          {submitStatus === 'error' && (
            <ErrorMessage>
              <FaTimesCircle />
              Error al registrar el chofer. Intenta nuevamente.
            </ErrorMessage>
          )}
        </RegistrationForm>
      </RegistrationContent>
    </RegistrationContainer>
  );
};

export default DriverRegistration;

