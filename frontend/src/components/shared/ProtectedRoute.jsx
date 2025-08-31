import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ 
  children, 
  requiredRole = null, 
  redirectTo = '/connect' 
}) => {
  const { user, isConnected, isLoading } = useAuth();
  const location = useLocation();

  // Mostrar loading mientras se verifica la autenticación
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-stellar-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  // Si no está conectado, redirigir a la página de conexión
  if (!isConnected) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Si no hay usuario registrado, redirigir al registro
  if (!user) {
    return <Navigate to="/register" state={{ from: location }} replace />;
  }

  // Si se requiere un rol específico y el usuario no lo tiene
  if (requiredRole && user.role !== requiredRole) {
    // Redirigir al dashboard correspondiente al rol del usuario
    const userDashboard = user.role === 'cliente' ? '/client' : '/driver';
    return <Navigate to={userDashboard} replace />;
  }

  // Si todo está bien, renderizar el contenido
  return children;
};

export default ProtectedRoute;
