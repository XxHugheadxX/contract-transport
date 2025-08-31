import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOracle } from '../../contexts/OracleContext';
import ExchangeRateDisplay from '../shared/ExchangeRateDisplay';
import { Car, User, ArrowRight, Star, Shield, Zap } from 'lucide-react';

const Home = () => {
  const { isConnected, user } = useAuth();
  const { officialRate, parallelRate } = useOracle();

  const features = [
    {
      icon: <Car className="w-6 h-6" />,
      title: 'Servicios de Transporte',
      description: 'Conecta con conductores confiables para tus viajes diarios'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Seguridad Garantizada',
      description: 'Todas las transacciones están protegidas por la blockchain de Stellar'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Pagos Instantáneos',
      description: 'Realiza pagos rápidos y seguros usando criptomonedas'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Sistema de Calificaciones',
      description: 'Evalúa y califica a conductores para mantener la calidad del servicio'
    }
  ];

  const stats = [
    { label: 'Usuarios Registrados', value: '1,250+' },
    { label: 'Viajes Completados', value: '5,800+' },
    { label: 'Conductores Activos', value: '180+' },
    { label: 'Calificación Promedio', value: '4.8★' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stellar-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Transporte{' '}
              <span className="text-gradient bg-gradient-to-r from-stellar-600 to-blue-600 bg-clip-text text-transparent">
                Descentralizado
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Conecta con conductores confiables usando la tecnología blockchain de Stellar. 
              Pagos seguros, transparencia total y control completo de tus viajes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              {!isConnected ? (
                <>
                  <Link
                    to="/connect"
                    className="inline-flex items-center justify-center px-8 py-3 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors text-lg font-medium"
                  >
                    Conectar Wallet
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center px-8 py-3 bg-white text-stellar-600 border-2 border-stellar-600 rounded-lg hover:bg-stellar-50 transition-colors text-lg font-medium"
                  >
                    Registrarse
                  </Link>
                </>
              ) : (
                <Link
                  to={user?.role === 'cliente' ? '/client' : '/driver'}
                  className="inline-flex items-center justify-center px-8 py-3 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors text-lg font-medium"
                >
                  Ir al Dashboard
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              )}
            </div>

            {/* Tipos de cambio compactos */}
            <div className="max-w-2xl mx-auto">
              <ExchangeRateDisplay compact={true} showTitle={false} />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir Transport dApp?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Combinamos la conveniencia del transporte tradicional con la seguridad y transparencia de la blockchain
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-stellar-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stellar-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Números que hablan por sí solos
            </h2>
            <p className="text-xl text-gray-600">
              Nuestra plataforma está creciendo rápidamente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-stellar-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-stellar-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para empezar?
          </h2>
          <p className="text-xl text-stellar-100 mb-8">
            Únete a la revolución del transporte descentralizado
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isConnected ? (
              <>
                <Link
                  to="/connect"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-stellar-600 rounded-lg hover:bg-gray-50 transition-colors text-lg font-medium"
                >
                  Conectar Wallet
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-8 py-3 bg-transparent text-white border-2 border-white rounded-lg hover:bg-white hover:text-stellar-600 transition-colors text-lg font-medium"
                >
                  Registrarse
                </Link>
              </>
            ) : (
              <Link
                to={user?.role === 'cliente' ? '/client' : '/driver'}
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-stellar-600 rounded-lg hover:bg-gray-50 transition-colors text-lg font-medium"
              >
                Ir al Dashboard
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Transport dApp</h3>
              <p className="text-gray-400 text-sm">
                Plataforma de transporte descentralizada construida sobre Stellar blockchain
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Tecnología</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Stellar Blockchain</li>
                <li>• Soroban Smart Contracts</li>
                <li>• Freighter Wallet</li>
                <li>• React & TailwindCSS</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Enlaces Útiles</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>
                  <a href="https://stellar.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Stellar.org
                  </a>
                </li>
                <li>
                  <a href="https://soroban.stellar.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Soroban Docs
                  </a>
                </li>
                <li>
                  <a href="https://docs.freighter.app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    Freighter Docs
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Transport dApp. Construido con ❤️ sobre Stellar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
