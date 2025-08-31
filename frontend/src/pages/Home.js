import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaCar, 
  FaWifi, 
  FaShieldAlt, 
  FaGift, 
  FaRocket,
  FaArrowRight,
  FaPlay
} from 'react-icons/fa';

const HomeContainer = styled.div`
  min-height: 100vh;
  background: var(--gradient-primary);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
    opacity: 0.3;
    z-index: 1;
  }
`;

const HeroSection = styled.section`
  padding: var(--spacing-24) var(--spacing-6);
  text-align: center;
  color: white;
  position: relative;
  z-index: 2;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const HeroTitle = styled(motion.h1)`
  font-family: var(--font-family-accent);
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-extrabold);
  margin-bottom: var(--spacing-6);
  line-height: 1.1;
  background: linear-gradient(135deg, #ffffff 0%, #fbbf24 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: var(--font-size-4xl);
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-8);
  opacity: 0.95;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  font-weight: var(--font-weight-medium);
  
  @media (max-width: 768px) {
    font-size: var(--font-size-lg);
  }
`;

const HeroButtons = styled(motion.div)`
  display: flex;
  gap: var(--spacing-4);
  justify-content: center;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const Button = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-4) var(--spacing-6);
  border-radius: var(--border-radius-xl);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  transition: all var(--transition-bounce);
  font-size: var(--font-size-lg);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &.primary {
    background: var(--gradient-secondary);
    color: white;
    box-shadow: var(--shadow-primary);
    
    &:hover {
      transform: translateY(-3px) scale(1.05);
      box-shadow: var(--shadow-2xl);
    }
  }
  
  &.secondary {
    background: rgba(255, 255, 255, 0.15);
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.3);
    backdrop-filter: blur(10px);
    
    &:hover {
      background: rgba(255, 255, 255, 0.25);
      border-color: rgba(255, 255, 255, 0.5);
      transform: translateY(-2px);
    }
  }
`;

const FeaturesSection = styled.section`
  padding: var(--spacing-24) var(--spacing-6);
  background: var(--white);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 100px;
    background: linear-gradient(to bottom, transparent, var(--white));
  }
`;

const FeaturesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  text-align: center;
  font-family: var(--font-family-accent);
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-16);
  color: var(--gray-900);
  font-weight: var(--font-weight-bold);
  
  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background: var(--gradient-primary);
    margin: var(--spacing-4) auto 0;
    border-radius: var(--border-radius-full);
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-8);
`;

const FeatureCard = styled(motion.div)`
  background: var(--white);
  padding: var(--spacing-8);
  border-radius: var(--border-radius-2xl);
  box-shadow: var(--shadow-lg);
  text-align: center;
  border: 1px solid var(--gray-100);
  transition: all var(--transition-bounce);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gradient-primary);
    transform: scaleX(0);
    transition: transform var(--transition-normal);
  }
  
  &:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: var(--shadow-2xl);
    
    &::before {
      transform: scaleX(1);
    }
  }
`;

const FeatureIcon = styled.div`
  width: 80px;
  height: 80px;
  background: var(--gradient-primary);
  border-radius: var(--border-radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-6);
  font-size: var(--font-size-3xl);
  color: white;
  box-shadow: var(--shadow-primary);
  transition: all var(--transition-bounce);
  
  ${FeatureCard}:hover & {
    transform: rotate(360deg) scale(1.1);
  }
`;

const FeatureTitle = styled.h3`
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-4);
  color: var(--gray-900);
  font-weight: var(--font-weight-semibold);
`;

const FeatureDescription = styled.p`
  color: var(--gray-600);
  line-height: 1.6;
  font-size: var(--font-size-base);
`;

const StatsSection = styled.section`
  padding: var(--spacing-20) var(--spacing-6);
  background: var(--gradient-light);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(99,102,241,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
    opacity: 0.5;
  }
`;

const StatsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-8);
  text-align: center;
  position: relative;
  z-index: 2;
`;

const StatItem = styled(motion.div)`
  padding: var(--spacing-6);
  background: var(--white);
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--gray-100);
  transition: all var(--transition-normal);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
`;

const StatNumber = styled.div`
  font-family: var(--font-family-accent);
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-extrabold);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--spacing-2);
`;

const StatLabel = styled.div`
  color: var(--gray-600);
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-base);
`;

const CTA = styled.div`
  text-align: center;
  padding: var(--spacing-20) var(--spacing-6);
  background: var(--gradient-dark);
  color: white;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="stars" width="50" height="50" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="0.5" fill="rgba(255,255,255,0.2)"/></pattern></defs><rect width="100" height="100" fill="url(%23stars)"/></svg>');
    opacity: 0.3;
  }
`;

const CTAContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const CTATitle = styled.h2`
  font-family: var(--font-family-accent);
  font-size: var(--font-size-4xl);
  margin-bottom: var(--spacing-6);
  font-weight: var(--font-weight-bold);
`;

const CTADescription = styled.p`
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-8);
  opacity: 0.9;
  line-height: 1.6;
`;

const Home = () => {
  const features = [
    {
      icon: <FaCar />,
      title: "Gestión de Choferes",
      description: "Registra y gestiona choferes de manera eficiente con verificación de identidad blockchain."
    },
    {
      icon: <FaWifi />,
      title: "Pagos NFC",
      description: "Realiza pagos instantáneos con tecnología NFC integrada en tu smartphone."
    },
    {
      icon: <FaShieldAlt />,
      title: "Seguridad Blockchain",
      description: "Todas las transacciones están protegidas por la tecnología blockchain de Stellar."
    },
    {
      icon: <FaGift />,
      title: "Sistema de Recompensas",
      description: "Gana NFTs únicos y recompensas por cada viaje completado en la plataforma."
    }
  ];

  const stats = [
    { number: "1000+", label: "Choferes Registrados" },
    { number: "50,000+", label: "Viajes Completados" },
    { number: "99.9%", label: "Uptime del Sistema" },
    { number: "24/7", label: "Soporte Disponible" }
  ];

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            El Futuro del Transporte
            <br />
            <span style={{ background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Está Aquí
            </span>
          </HeroTitle>
          
          <HeroSubtitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Sistema de transporte inteligente con pagos NFC y blockchain. 
            Conecta choferes y pasajeros de manera segura y eficiente.
          </HeroSubtitle>
          
          <HeroButtons
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button to="/driver-registration" className="primary">
              <FaRocket />
              Empezar Ahora
              <FaArrowRight />
            </Button>
            
            <Button to="/payment" className="secondary">
              <FaPlay />
              Ver Demo
            </Button>
          </HeroButtons>
        </HeroContent>
      </HeroSection>

      <FeaturesSection>
        <FeaturesContainer>
          <SectionTitle
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Características Principales
          </SectionTitle>
          
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FeatureIcon>{feature.icon}</FeatureIcon>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDescription>{feature.description}</FeatureDescription>
              </FeatureCard>
            ))}
          </FeaturesGrid>
        </FeaturesContainer>
      </FeaturesSection>

      <StatsSection>
        <StatsContainer>
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatItem>
          ))}
        </StatsContainer>
      </StatsSection>

      <CTA>
        <CTAContainer>
          <CTATitle>¿Listo para Revolucionar el Transporte?</CTATitle>
          <CTADescription>
            Únete a miles de usuarios que ya están disfrutando de la experiencia 
            del transporte del futuro con tecnología blockchain y NFC.
          </CTADescription>
          <Button to="/dashboard" className="primary">
            <FaRocket />
            Ir al Dashboard
            <FaArrowRight />
          </Button>
        </CTAContainer>
      </CTA>
    </HomeContainer>
  );
};

export default Home;
