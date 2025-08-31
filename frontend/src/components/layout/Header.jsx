import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Car, Wallet, User, LogOut } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();
  const { user, isConnected, disconnectWallet } = useAuth();

  const handleDisconnect = async () => {
    try {
      await disconnectWallet();
      navigate('/');
    } catch (err) {
      console.error('Error al desconectar:', err);
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-stellar-600 rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-stellar-900">Transport dApp</span>
          </Link>

          {/* Navegación */}
          <nav className="hidden md:flex items-center space-x-8">
            {isConnected && user && (
              <>
                {user.role === 'cliente' && (
                  <>
                    <Link to="/client" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Dashboard
                    </Link>
                    <Link to="/client/request" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Solicitar Servicio
                    </Link>
                    <Link to="/client/history" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Historial
                    </Link>
                    <Link to="/client/profile" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Perfil
                    </Link>
                  </>
                )}
                {user.role === 'chofer' && (
                  <>
                    <Link to="/driver" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Dashboard
                    </Link>
                    <Link to="/driver/requests" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Solicitudes
                    </Link>
                    <Link to="/driver/earnings" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Ganancias
                    </Link>
                    <Link to="/driver/profile" className="text-gray-600 hover:text-stellar-600 transition-colors">
                      Perfil
                    </Link>
                  </>
                )}
              </>
            )}
            <Link to="/rates" className="text-gray-600 hover:text-stellar-600 transition-colors">
              Tipos de Cambio
            </Link>
          </nav>

          {/* Acciones del usuario */}
          <div className="flex items-center space-x-4">
            {isConnected && user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Wallet className="w-4 h-4 text-stellar-600" />
                  <span className="text-sm text-gray-600">
                    {user.publicKey?.slice(0, 6)}...{user.publicKey?.slice(-4)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-600">{user.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.role === 'cliente' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    {user.role === 'cliente' ? 'Cliente' : 'Chofer'}
                  </span>
                </div>
                <button
                  onClick={handleDisconnect}
                  className="flex items-center space-x-2 px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Desconectar</span>
                </button>
              </div>
            ) : (
              <Link
                to="/connect"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors"
              >
                <Wallet className="w-4 h-4" />
                <span>Conectar Wallet</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
