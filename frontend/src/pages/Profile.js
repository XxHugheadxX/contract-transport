import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaWallet,
  FaEdit,
  FaSave,
  FaTimes,
  FaCamera,
  FaShieldAlt,
  FaHistory,
  FaCog
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const ProfileContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding: var(--spacing-8) var(--spacing-6);
`;

const ProfileContent = styled.div`
  max-width: 1000px;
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

const ProfileGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--spacing-8);
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProfileCard = styled(motion.div)`
  background: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-100);
`;

const ProfileImage = styled.div`
  width: 120px;
  height: 120px;
  border-radius: var(--border-radius-full);
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: var(--font-size-4xl);
  margin: 0 auto var(--spacing-4);
  position: relative;
  cursor: pointer;
  transition: all var(--transition-fast);
  
  &:hover {
    transform: scale(1.05);
  }
`;

const ImageUpload = styled.input`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
`;

const CameraIcon = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  width: 32px;
  height: 32px;
  background: var(--primary);
  border-radius: var(--border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: var(--font-size-sm);
`;

const ProfileName = styled.h2`
  font-size: var(--font-size-2xl);
  color: var(--gray-900);
  text-align: center;
  margin-bottom: var(--spacing-2);
`;

const ProfileEmail = styled.p`
  color: var(--gray-600);
  text-align: center;
  margin-bottom: var(--spacing-4);
`;

const ProfileStats = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4);
  margin-top: var(--spacing-6);
`;

const StatItem = styled.div`
  text-align: center;
  padding: var(--spacing-3);
  background: var(--gray-50);
  border-radius: var(--border-radius);
`;

const StatValue = styled.div`
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--primary);
  margin-bottom: var(--spacing-1);
`;

const StatLabel = styled.div`
  font-size: var(--font-size-xs);
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const SectionTitle = styled.h3`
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
  
  &:disabled {
    background: var(--gray-100);
    cursor: not-allowed;
  }
`;

const TextArea = styled.textarea`
  padding: var(--spacing-3);
  border: 2px solid var(--gray-200);
  border-radius: var(--border-radius);
  font-size: var(--font-size-base);
  resize: vertical;
  min-height: 80px;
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

const ButtonGroup = styled.div`
  display: flex;
  gap: var(--spacing-3);
  margin-top: var(--spacing-6);
`;

const Button = styled.button`
  padding: var(--spacing-3) var(--spacing-6);
  border: none;
  border-radius: var(--border-radius-lg);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  
  &.primary {
    background: var(--primary);
    color: white;
    
    &:hover:not(:disabled) {
      background: var(--primary-dark);
      transform: translateY(-1px);
    }
  }
  
  &.secondary {
    background: var(--gray-200);
    color: var(--gray-700);
    
    &:hover:not(:disabled) {
      background: var(--gray-300);
    }
  }
  
  &.danger {
    background: var(--error);
    color: white;
    
    &:hover:not(:disabled) {
      background: var(--error);
      opacity: 0.8;
    }
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const WalletSection = styled.div`
  background: var(--gray-50);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-4);
  margin-top: var(--spacing-4);
`;

const WalletAddress = styled.div`
  font-family: monospace;
  background: white;
  padding: var(--spacing-3);
  border-radius: var(--border-radius);
  border: 1px solid var(--gray-200);
  word-break: break-all;
  font-size: var(--font-size-sm);
  color: var(--gray-700);
`;

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [profileData, setProfileData] = useState({
    firstName: 'Juan Carlos',
    lastName: 'Pérez',
    email: 'juan.perez@email.com',
    phone: '+1 234 567 8900',
    address: '123 Calle Principal, Ciudad',
    bio: 'Usuario activo del sistema de transporte inteligente. Me encanta viajar y conocer nuevos lugares.',
    walletAddress: 'GBGM23CZ7QJWQNX7KGDDVWU7EZEQRPRG6DEN7IZUYBA3ZMNH6K2EHJ7A'
  });

  const [userStats] = useState({
    totalRides: 24,
    totalSpent: 156.75,
    memberSince: '2024-01-15',
    level: 'Oro'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // Simular guardado
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsEditing(false);
      toast.success('Perfil actualizado exitosamente');
    } catch (error) {
      toast.error('Error al actualizar el perfil');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Aquí podrías resetear los datos si es necesario
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      toast.success('Imagen de perfil actualizada');
      // Aquí implementarías la lógica para subir la imagen
    }
  };

  return (
    <ProfileContainer>
      <ProfileContent>
        <PageHeader>
          <PageTitle>Mi Perfil</PageTitle>
          <PageSubtitle>
            Gestiona tu información personal y configuración de cuenta
          </PageSubtitle>
        </PageHeader>

        <ProfileGrid>
          {/* Tarjeta de perfil lateral */}
          <ProfileCard
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ProfileImage>
              <FaUser />
              <ImageUpload
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <CameraIcon>
                <FaCamera />
              </CameraIcon>
            </ProfileImage>
            
            <ProfileName>{profileData.firstName} {profileData.lastName}</ProfileName>
            <ProfileEmail>{profileData.email}</ProfileEmail>
            
            <ProfileStats>
              <StatItem>
                <StatValue>{userStats.totalRides}</StatValue>
                <StatLabel>Viajes</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>${userStats.totalSpent}</StatValue>
                <StatLabel>Gastado</StatLabel>
              </StatItem>
            </ProfileStats>
            
            <div style={{ marginTop: 'var(--spacing-4)', textAlign: 'center' }}>
              <div style={{ 
                background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', 
                color: 'white', 
                padding: 'var(--spacing-2) var(--spacing-3)', 
                borderRadius: 'var(--border-radius)', 
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)'
              }}>
                Nivel {userStats.level}
              </div>
            </div>
          </ProfileCard>

          {/* Formulario de perfil principal */}
          <ProfileCard
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-4)' }}>
              <SectionTitle>
                <FaUser />
                Información Personal
              </SectionTitle>
              
              {!isEditing ? (
                <Button className="secondary" onClick={() => setIsEditing(true)}>
                  <FaEdit />
                  Editar
                </Button>
              ) : (
                <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                  <Button className="primary" onClick={handleSave} disabled={isSaving}>
                    <FaSave />
                    {isSaving ? 'Guardando...' : 'Guardar'}
                  </Button>
                  <Button className="secondary" onClick={handleCancel}>
                    <FaTimes />
                    Cancelar
                  </Button>
                </div>
              )}
            </div>

            <FormGrid>
              <FormGroup>
                <Label>Nombre</Label>
                <Input
                  type="text"
                  name="firstName"
                  value={profileData.firstName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Apellido</Label>
                <Input
                  type="text"
                  name="lastName"
                  value={profileData.lastName}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Email</Label>
                <Input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Teléfono</Label>
                <Input
                  type="tel"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Dirección</Label>
                <Input
                  type="text"
                  name="address"
                  value={profileData.address}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                />
              </FormGroup>
              
              <FormGroup>
                <Label>Biografía</Label>
                <TextArea
                  name="bio"
                  value={profileData.bio}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  placeholder="Cuéntanos sobre ti..."
                />
              </FormGroup>
            </FormGrid>

            {/* Sección de Wallet */}
            <div style={{ marginTop: 'var(--spacing-6)' }}>
              <SectionTitle>
                <FaWallet />
                Información de Wallet
              </SectionTitle>
              
              <WalletSection>
                <Label>Dirección de Wallet (Stellar)</Label>
                <WalletAddress>
                  {profileData.walletAddress}
                </WalletAddress>
                <p style={{ 
                  fontSize: 'var(--font-size-sm)', 
                  color: 'var(--gray-600)', 
                  marginTop: 'var(--spacing-2)' 
                }}>
                  Esta es tu dirección de wallet en la red Stellar para recibir pagos y recompensas.
                </p>
              </WalletSection>
            </div>

            {/* Acciones adicionales */}
            <div style={{ marginTop: 'var(--spacing-6)' }}>
              <SectionTitle>
                <FaCog />
                Acciones de Cuenta
              </SectionTitle>
              
              <ButtonGroup>
                <Button className="secondary">
                  <FaHistory />
                  Historial
                </Button>
                <Button className="secondary">
                  <FaShieldAlt />
                  Seguridad
                </Button>
                <Button className="danger">
                  <FaTimes />
                  Cerrar Sesión
                </Button>
              </ButtonGroup>
            </div>
          </ProfileCard>
        </ProfileGrid>
      </ProfileContent>
    </ProfileContainer>
  );
};

export default Profile;
