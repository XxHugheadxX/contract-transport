import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaTrophy, 
  FaGift, 
  FaStar, 
  FaMedal,
  FaRoute,
  FaCoins,
  FaCheckCircle,
  FaLock,
  FaUnlock
} from 'react-icons/fa';

const RewardsContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding: var(--spacing-8) var(--spacing-6);
`;

const RewardsContent = styled.div`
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

const StatsSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--border-radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: var(--font-size-xl);
  margin: 0 auto var(--spacing-4);
`;

const StatValue = styled.div`
  font-size: var(--font-size-2xl);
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
  padding-bottom: var(--spacing-2);
  border-bottom: 2px solid var(--gray-100);
`;

const RewardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-4);
  margin-top: var(--spacing-6);
`;

const RewardCard = styled(motion.div)`
  background: ${props => props.unlocked ? 'linear-gradient(135deg, #fef3c7 0%, #fde68a 0%)' : 'var(--gray-50)'};
  border: 2px solid ${props => props.unlocked ? 'var(--warning)' : 'var(--gray-200)'};
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-4);
  text-align: center;
  position: relative;
  transition: all var(--transition-fast);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
`;

const RewardIcon = styled.div`
  width: 60px;
  height: 60px;
  background: ${props => props.unlocked ? 'var(--warning)' : 'var(--gray-300)'};
  border-radius: var(--border-radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.unlocked ? 'white' : 'var(--gray-500)'};
  font-size: var(--font-size-2xl);
  margin: 0 auto var(--spacing-3);
`;

const RewardTitle = styled.h3`
  font-size: var(--font-size-lg);
  color: var(--gray-900);
  margin-bottom: var(--spacing-2);
`;

const RewardDescription = styled.p`
  font-size: var(--font-size-sm);
  color: var(--gray-600);
  margin-bottom: var(--spacing-3);
`;

const RewardRequirement = styled.div`
  font-size: var(--font-size-xs);
  color: var(--gray-500);
  background: var(--gray-100);
  padding: var(--spacing-2);
  border-radius: var(--border-radius);
  margin-bottom: var(--spacing-3);
`;

const RewardStatus = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  
  &.unlocked {
    color: var(--success);
  }
  
  &.locked {
    color: var(--gray-500);
  }
`;

const SideSection = styled.div`
  background: white;
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-100);
`;

const ProgressSection = styled.div`
  margin-bottom: var(--spacing-6);
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: var(--gray-200);
  border-radius: var(--border-radius-full);
  overflow: hidden;
  margin: var(--spacing-3) 0;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  width: ${props => props.progress}%;
  transition: width var(--transition-slow);
`;

const ProgressText = styled.div`
  font-size: var(--font-size-sm);
  color: var(--gray-600);
  text-align: center;
`;

const NextReward = styled.div`
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
  padding: var(--spacing-4);
  border-radius: var(--border-radius-lg);
  text-align: center;
  margin-top: var(--spacing-4);
`;

const NextRewardTitle = styled.h3`
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-2);
`;

const NextRewardDescription = styled.p`
  font-size: var(--font-size-sm);
  opacity: 0.9;
`;

const Rewards = () => {
  const [userStats, setUserStats] = useState({
    totalRides: 12,
    currentStreak: 5,
    totalPoints: 850,
    level: 3
  });

  const [rewards, setRewards] = useState([
    {
      id: 1,
      title: "Primer Viaje",
      description: "NFT conmemorativo de tu primer viaje",
      requirement: "1 viaje",
      unlocked: true,
      icon: <FaStar />
    },
    {
      id: 2,
      title: "Viajero Frecuente",
      description: "NFT por completar 5 viajes",
      requirement: "5 viajes",
      unlocked: userStats.totalRides >= 5,
      icon: <FaRoute />
    },
    {
      id: 3,
      title: "Semana Perfecta",
      description: "NFT por 7 viajes en una semana",
      requirement: "7 viajes en 7 días",
      unlocked: userStats.currentStreak >= 7,
      icon: <FaMedal />
    },
    {
      id: 4,
      title: "Viajero Experto",
      description: "NFT exclusivo por 25 viajes",
      requirement: "25 viajes",
      unlocked: userStats.totalRides >= 25,
      icon: <FaTrophy />
    },
    {
      id: 5,
      title: "Maestro del Transporte",
      description: "NFT legendario por 100 viajes",
      requirement: "100 viajes",
      unlocked: userStats.totalRides >= 100,
      icon: <FaGift />
    },
    {
      id: 6,
      title: "Rey de la Carretera",
      description: "NFT épico por 500 viajes",
      requirement: "500 viajes",
      unlocked: userStats.totalRides >= 500,
      icon: <FaCoins />
    }
  ]);

  const nextReward = rewards.find(r => !r.unlocked);
  const progressToNext = nextReward ? 
    (userStats.totalRides / parseInt(nextReward.requirement.split(' ')[0])) * 100 : 100;

  return (
    <RewardsContainer>
      <RewardsContent>
        <PageHeader>
          <PageTitle>Sistema de Recompensas</PageTitle>
          <PageSubtitle>
            Gana NFTs únicos y recompensas por tus viajes en el sistema de transporte
          </PageSubtitle>
        </PageHeader>

        {/* Estadísticas del usuario */}
        <StatsSection>
          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <StatIcon>
              <FaRoute />
            </StatIcon>
            <StatValue>{userStats.totalRides}</StatValue>
            <StatLabel>Viajes Totales</StatLabel>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <StatIcon>
              <FaStar />
            </StatIcon>
            <StatValue>{userStats.currentStreak}</StatValue>
            <StatLabel>Racha Actual</StatLabel>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <StatIcon>
              <FaCoins />
            </StatIcon>
            <StatValue>{userStats.totalPoints}</StatValue>
            <StatLabel>Puntos Totales</StatLabel>
          </StatCard>

          <StatCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <StatIcon>
              <FaTrophy />
            </StatIcon>
            <StatValue>{userStats.level}</StatValue>
            <StatLabel>Nivel Actual</StatLabel>
          </StatCard>
        </StatsSection>

        <ContentGrid>
          {/* Sección principal de recompensas */}
          <MainSection>
            <SectionTitle>
              <FaGift />
              Recompensas Disponibles
            </SectionTitle>
            
            <RewardsGrid>
              {rewards.map((reward, index) => (
                <RewardCard
                  key={reward.id}
                  unlocked={reward.unlocked}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <RewardIcon unlocked={reward.unlocked}>
                    {reward.unlocked ? reward.icon : <FaLock />}
                  </RewardIcon>
                  
                  <RewardTitle>{reward.title}</RewardTitle>
                  <RewardDescription>{reward.description}</RewardDescription>
                  
                  <RewardRequirement>
                    Requisito: {reward.requirement}
                  </RewardRequirement>
                  
                  <RewardStatus className={reward.unlocked ? 'unlocked' : 'locked'}>
                    {reward.unlocked ? (
                      <>
                        <FaCheckCircle />
                        Desbloqueado
                      </>
                    ) : (
                      <>
                        <FaLock />
                        Bloqueado
                      </>
                    )}
                  </RewardStatus>
                </RewardCard>
              ))}
            </RewardsGrid>
          </MainSection>

          {/* Barra lateral */}
          <SideSection>
            <ProgressSection>
              <SectionTitle>
                <FaRoute />
                Progreso
              </SectionTitle>
              
              <ProgressBar>
                <ProgressFill progress={Math.min(progressToNext, 100)} />
              </ProgressBar>
              
              <ProgressText>
                {userStats.totalRides} / {nextReward ? nextReward.requirement.split(' ')[0] : '∞'} viajes
              </ProgressText>
            </ProgressSection>

            {nextReward && (
              <NextReward>
                <NextRewardTitle>Próxima Recompensa</NextRewardTitle>
                <NextRewardDescription>
                  {nextReward.title} - {nextReward.requirement}
                </NextRewardDescription>
              </NextReward>
            )}

            <div style={{ marginTop: 'var(--spacing-6)' }}>
              <h4 style={{ marginBottom: 'var(--spacing-3)', color: 'var(--gray-700)' }}>
                Cómo Ganar Recompensas:
              </h4>
              <ul style={{ color: 'var(--gray-600)', lineHeight: 1.6, fontSize: 'var(--font-size-sm)' }}>
                <li>✅ Completa viajes regularmente</li>
                <li>✅ Mantén una racha de viajes</li>
                <li>✅ Usa pagos NFC para bonificaciones</li>
                <li>✅ Invita amigos al sistema</li>
                <li>✅ Participa en eventos especiales</li>
              </ul>
            </div>
          </SideSection>
        </ContentGrid>
      </RewardsContent>
    </RewardsContainer>
  );
};

export default Rewards;

