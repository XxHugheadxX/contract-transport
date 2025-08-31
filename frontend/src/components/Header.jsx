import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCar, 
  FaBars, 
  FaTimes, 
  FaUser,
  FaWallet,
  FaCog
} from 'react-icons/fa';

const HeaderContainer = styled.header`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  position: sticky;
  top: 0;
  z-index: var(--z-fixed);
  transition: all var(--transition-normal);
  
  &.scrolled {
    background: rgba(255, 255, 255, 0.98);
    box-shadow: var(--shadow-lg);
  }
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-4) var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  text-decoration: none;
  font-family: var(--font-family-accent);
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--gray-900);
  transition: all var(--transition-normal);
  
  &:hover {
    transform: scale(1.05);
  }
`;

const LogoIcon = styled.div`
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

const LogoText = styled.span`
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: var(--spacing-8);
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: var(--gray-700);
  font-weight: var(--font-weight-medium);
  padding: var(--spacing-2) var(--spacing-3);
  border-radius: var(--border-radius);
  transition: all var(--transition-normal);
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background: var(--gradient-primary);
    transition: all var(--transition-normal);
    transform: translateX(-50%);
  }
  
  &:hover {
    color: var(--primary);
    transform: translateY(-1px);
    
    &::after {
      width: 100%;
    }
  }
  
  &.active {
    color: var(--primary);
    background: rgba(99, 102, 241, 0.1);
    
    &::after {
      width: 100%;
    }
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const UserButton = styled.button`
  background: var(--gradient-primary);
  color: white;
  border: none;
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--border-radius-lg);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-bounce);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  box-shadow: var(--shadow-primary);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--gray-700);
  font-size: var(--font-size-xl);
  cursor: pointer;
  padding: var(--spacing-2);
  border-radius: var(--border-radius);
  transition: all var(--transition-normal);
  
  @media (max-width: 768px) {
    display: block;
  }
  
  &:hover {
    background: var(--gray-100);
    color: var(--primary);
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  z-index: var(--z-modal);
  display: flex;
  flex-direction: column;
  padding: var(--spacing-8) var(--spacing-6);
`;

const MobileMenuHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-8);
`;

const MobileMenuClose = styled.button`
  background: none;
  border: none;
  color: var(--gray-700);
  font-size: var(--font-size-xl);
  cursor: pointer;
  padding: var(--spacing-2);
  border-radius: var(--border-radius);
  transition: all var(--transition-normal);
  
  &:hover {
    background: var(--gray-100);
    color: var(--primary);
  }
`;

const MobileNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  flex: 1;
`;

const MobileNavLink = styled(Link)`
  text-decoration: none;
  color: var(--gray-700);
  font-weight: var(--font-weight-medium);
  padding: var(--spacing-4);
  border-radius: var(--border-radius-lg);
  transition: all var(--transition-normal);
  font-size: var(--font-size-lg);
  border: 1px solid transparent;
  
  &:hover {
    color: var(--primary);
    background: rgba(99, 102, 241, 0.05);
    border-color: rgba(99, 102, 241, 0.1);
    transform: translateX(8px);
  }
  
  &.active {
    color: var(--primary);
    background: rgba(99, 102, 241, 0.1);
    border-color: var(--primary);
  }
`;

const MobileUserSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin-top: auto;
  padding-top: var(--spacing-6);
  border-top: 1px solid var(--gray-200);
`;

const MobileUserButton = styled.button`
  background: var(--gradient-primary);
  color: white;
  border: none;
  padding: var(--spacing-4);
  border-radius: var(--border-radius-lg);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-bounce);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-lg);
  box-shadow: var(--shadow-primary);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
`;

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/payment', label: 'Pagos' },
    { path: '/driver-registration', label: 'Choferes' },
    { path: '/rewards', label: 'Recompensas' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <HeaderContainer className={isScrolled ? 'scrolled' : ''}>
      <HeaderContent>
        <Logo to="/">
          <LogoIcon>
            <FaCar />
          </LogoIcon>
          <LogoText>TransportApp</LogoText>
        </Logo>

        <Navigation>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={isActive(item.path) ? 'active' : ''}
            >
              {item.label}
            </NavLink>
          ))}
        </Navigation>

        <UserSection>
          <UserButton>
            <FaWallet />
            Conectar Wallet
          </UserButton>
          <UserButton>
            <FaUser />
            Mi Perfil
          </UserButton>
        </UserSection>

        <MobileMenuButton
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Abrir menú móvil"
        >
          <FaBars />
        </MobileMenuButton>
      </HeaderContent>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <MobileMenuHeader>
              <Logo to="/" onClick={() => setIsMobileMenuOpen(false)}>
                <LogoIcon>
                  <FaCar />
                </LogoIcon>
                <LogoText>TransportApp</LogoText>
              </Logo>
              <MobileMenuClose
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Cerrar menú móvil"
              >
                <FaTimes />
              </MobileMenuClose>
            </MobileMenuHeader>

            <MobileNav>
              {navItems.map((item) => (
                <MobileNavLink
                  key={item.path}
                  to={item.path}
                  className={isActive(item.path) ? 'active' : ''}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </MobileNavLink>
              ))}
            </MobileNav>

            <MobileUserSection>
              <MobileUserButton>
                <FaWallet />
                Conectar Wallet
              </MobileUserButton>
              <MobileUserButton>
                <FaUser />
                Mi Perfil
              </MobileUserButton>
            </MobileUserSection>
          </MobileMenu>
        )}
      </AnimatePresence>
    </HeaderContainer>
  );
};

export default Header;
