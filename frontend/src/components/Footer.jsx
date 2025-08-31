import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaCar, 
  FaTwitter, 
  FaFacebook, 
  FaInstagram, 
  FaLinkedin,
  FaGithub,
  FaHeart,
  FaArrowUp
} from 'react-icons/fa';

const FooterContainer = styled.footer`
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
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
    opacity: 0.3;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-16) var(--spacing-6) var(--spacing-8);
  position: relative;
  z-index: 2;
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--spacing-8);
  margin-bottom: var(--spacing-12);
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-6);
  }
`;

const FooterBrand = styled.div`
  max-width: 300px;
`;

const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-4);
`;

const FooterLogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: var(--gradient-primary);
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: var(--font-size-lg);
  box-shadow: var(--shadow-primary);
`;

const FooterLogoText = styled.span`
  font-family: var(--font-family-accent);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FooterDescription = styled.p`
  color: var(--gray-300);
  line-height: 1.6;
  margin-bottom: var(--spacing-4);
  font-size: var(--font-size-base);
`;

const SocialLinks = styled.div`
  display: flex;
  gap: var(--spacing-3);
`;

const SocialLink = styled(motion.a)`
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-decoration: none;
  transition: all var(--transition-bounce);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  &:hover {
    background: var(--gradient-primary);
    transform: translateY(-3px) scale(1.1);
    box-shadow: var(--shadow-primary);
  }
`;

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
`;

const FooterSectionTitle = styled.h3`
  font-family: var(--font-family-secondary);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-4);
  color: white;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 30px;
    height: 2px;
    background: var(--gradient-primary);
    border-radius: var(--border-radius-full);
  }
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

const FooterLink = styled(Link)`
  color: var(--gray-300);
  text-decoration: none;
  transition: all var(--transition-normal);
  padding: var(--spacing-1) 0;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: 0;
    height: 2px;
    background: var(--gradient-primary);
    transition: width var(--transition-normal);
    transform: translateY(-50%);
  }
  
  &:hover {
    color: white;
    transform: translateX(8px);
    
    &::before {
      width: 20px;
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: var(--spacing-6);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-4);
  
  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.div`
  color: var(--gray-400);
  font-size: var(--font-size-sm);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

const HeartIcon = styled(FaHeart)`
  color: var(--secondary);
  animation: pulse 2s infinite;
`;

const BackToTop = styled(motion.button)`
  background: var(--gradient-primary);
  color: white;
  border: none;
  width: 50px;
  height: 50px;
  border-radius: var(--border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-bounce);
  box-shadow: var(--shadow-primary);
  
  &:hover {
    transform: translateY(-3px) scale(1.1);
    box-shadow: var(--shadow-lg);
  }
`;

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer>
      <FooterContent>
        <FooterTop>
          <FooterBrand>
            <FooterLogo>
              <FooterLogoIcon>
                <FaCar />
              </FooterLogoIcon>
              <FooterLogoText>TransportApp</FooterLogoText>
            </FooterLogo>
            <FooterDescription>
              Revolucionando el transporte con tecnología blockchain y pagos NFC. 
              Conectamos choferes y pasajeros de manera segura y eficiente.
            </FooterDescription>
            <SocialLinks>
              <SocialLink
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTwitter />
              </SocialLink>
              <SocialLink
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaFacebook />
              </SocialLink>
              <SocialLink
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaInstagram />
              </SocialLink>
              <SocialLink
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaLinkedin />
              </SocialLink>
              <SocialLink
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaGithub />
              </SocialLink>
            </SocialLinks>
          </FooterBrand>

          <FooterSection>
            <FooterSectionTitle>Plataforma</FooterSectionTitle>
            <FooterLinks>
              <FooterLink to="/dashboard">Dashboard</FooterLink>
              <FooterLink to="/payment">Pagos NFC</FooterLink>
              <FooterLink to="/driver-registration">Registro Choferes</FooterLink>
              <FooterLink to="/rewards">Recompensas</FooterLink>
              <FooterLink to="/profile">Mi Perfil</FooterLink>
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <FooterSectionTitle>Recursos</FooterSectionTitle>
            <FooterLinks>
              <FooterLink to="/help">Centro de Ayuda</FooterLink>
              <FooterLink to="/docs">Documentación</FooterLink>
              <FooterLink to="/api">API</FooterLink>
              <FooterLink to="/status">Estado del Sistema</FooterLink>
              <FooterLink to="/roadmap">Roadmap</FooterLink>
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <FooterSectionTitle>Empresa</FooterSectionTitle>
            <FooterLinks>
              <FooterLink to="/about">Acerca de Nosotros</FooterLink>
              <FooterLink to="/careers">Carreras</FooterLink>
              <FooterLink to="/press">Prensa</FooterLink>
              <FooterLink to="/contact">Contacto</FooterLink>
              <FooterLink to="/legal">Legal</FooterLink>
            </FooterLinks>
          </FooterSection>
        </FooterTop>

        <FooterBottom>
          <Copyright>
            © {currentYear} TransportApp. Hecho con <HeartIcon /> en México.
          </Copyright>
          
          <BackToTop
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Volver arriba"
          >
            <FaArrowUp />
          </BackToTop>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
