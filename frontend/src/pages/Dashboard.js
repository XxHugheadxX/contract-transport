import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaChartLine, 
  FaUsers, 
  FaCar, 
  FaCreditCard,
  FaWifi,
  FaTrophy,
  FaCalendarAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding: var(--spacing-8) var(--spacing-6);
`;

const DashboardContent = styled.div`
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

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-8);
`;

const StatCard = styled(motion.div)`
  background: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-100);
  text-align: center;
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: var(--font-size-2xl);
  margin: 0 auto var(--spacing-4);
`;

const StatValue = styled.div`
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--gray-900);
  margin-bottom: var(--spacing-2);
`;

const StatLabel = styled.div`
  font-size: var(--font-size-sm);
  color: var(--gray-600);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--spacing-8);
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MainSection = styled.div`
  background: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-100);
`;

const SectionTitle = styled.h2`
  font-size: var(--font-size-xl);
  color: var(--gray-900);
  margin-bottom: var(--spacing-4);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

const RecentActivity = styled.div`
  margin-top: var(--spacing-6);
`;

const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3);
  border-bottom: 1px solid var(--gray-100);
  
  &:last-child {
    border-bottom: none;
  }
`;

const ActivityIcon = styled.div`
  width: 40px;
  height: 40px;
  background: var(--gray-100);
  border-radius: var(--border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gray-600);
`;

const ActivityInfo = styled.div`
  flex: 1;
`;

const ActivityTitle = styled.div`
  font-weight: var(--font-weight-medium);
  color: var(--gray-900);
`;

const ActivityTime = styled.div`
  font-size: var(--font-size-sm);
  color: var(--gray-500);
`;

const SideSection = styled.div`
  background: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-100);
`;

const QuickActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
`;

const ActionButton = styled.button`
  background: var(--primary);
  color: white;
  border: none;
  padding: var(--spacing-3);
  border-radius: var(--border-radius-lg);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all var(--transition-fast);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  
  &:hover {
    background: var(--primary-dark);
    transform: translateY(-1px);
  }
  
  &.secondary {
    background: var(--gray-200);
    color: var(--gray-700);
    
    &:hover {
      background: var(--gray-300);
    }
  }
`;

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDrivers: 24,
    totalRides: 156,
    totalRevenue: 2847.50,
    activeUsers: 89
  });

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'payment',
      title: 'Pago NFC completado',
      time: 'Hace 5 minutos',
      icon: <FaWifi />
    },
    {
      id: 2,
      type: 'driver',
      title: 'Nuevo chofer registrado',
      time: 'Hace 15 minutos',
      icon: <FaCar />
    },
    {
      id: 3,
      type: 'reward',
      title: 'NFT de recompensa minteado',
      time: 'Hace 1 hora',
      icon: <FaTrophy />
    },
    {
      id: 4,
      type: 'user',
      title: 'Nuevo usuario activo',
      time: 'Hace 2 horas',
      icon: <FaUsers />
    }
  ]);

  return (
    <DashboardContainer>
      <DashboardContent>
        <PageHeader>
          <PageTitle>Dashboard de Transporte</PageTitle>
          <PageSubtitle>
            Panel de control completo para monitorear tu sistema de transporte
          </PageSubtitle>
        </PageHeader>

        {/* Estadísticas principales */}
        <StatsGrid>
          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <StatIcon>
              <FaUsers />
            </StatIcon>
            <StatValue>{stats.totalDrivers}</StatValue>
            <StatLabel>Choferes Activos</StatLabel>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <StatIcon>
              <FaCar />
            </StatIcon>
            <StatValue>{stats.totalRides}</StatValue>
            <StatLabel>Viajes Completados</StatLabel>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <StatIcon>
              <FaCreditCard />
            </StatIcon>
            <StatValue>${stats.totalRevenue.toFixed(2)}</StatValue>
            <StatLabel>Ingresos Totales</StatLabel>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <StatIcon>
              <FaChartLine />
            </StatIcon>
            <StatValue>{stats.activeUsers}</StatValue>
            <StatLabel>Usuarios Activos</StatLabel>
          </StatCard>
        </StatsGrid>

        <ContentGrid>
          {/* Sección principal */}
          <MainSection>
            <SectionTitle>
              <FaCalendarAlt />
              Actividad Reciente
            </SectionTitle>
            
            <RecentActivity>
              {recentActivity.map((activity, index) => (
                <ActivityItem
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ActivityIcon>
                    {activity.icon}
                  </ActivityIcon>
                  <ActivityInfo>
                    <ActivityTitle>{activity.title}</ActivityTitle>
                    <ActivityTime>{activity.time}</ActivityTime>
                  </ActivityInfo>
                </ActivityItem>
              ))}
            </RecentActivity>
          </MainSection>

          {/* Barra lateral */}
          <SideSection>
            <SectionTitle>
              <FaMapMarkerAlt />
              Acciones Rápidas
            </SectionTitle>
            
            <QuickActions>
              <ActionButton>
                <FaWifi />
                Nuevo Pago NFC
              </ActionButton>
              
              <ActionButton className="secondary">
                <FaCar />
                Registrar Chofer
              </ActionButton>
              
              <ActionButton className="secondary">
                <FaTrophy />
                Ver Recompensas
              </ActionButton>
              
              <ActionButton className="secondary">
                <FaChartLine />
                Generar Reporte
              </ActionButton>
            </QuickActions>
          </SideSection>
        </ContentGrid>
      </DashboardContent>
    </DashboardContainer>
  );
};

export default Dashboard;
