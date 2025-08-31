import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { OracleProvider } from './contexts/OracleContext.jsx';

// Componentes de layout
import Header from './components/Header';
import Footer from './components/Footer';

// Componentes de páginas
import Home from './components/pages/Home';

// Componentes de autenticación
import ConnectWallet from './components/auth/ConnectWallet.jsx';
import UserRegistration from './components/auth/UserRegistration.jsx';

// Componentes de cliente
import ClientDashboard from './components/client/ClientDashboard.jsx';
import RequestService from './components/client/RequestService.jsx';
import ClientHistory from './components/client/ClientHistory.jsx';
import ClientProfile from './components/client/ClientProfile.jsx';

// Componentes de chofer
import DriverDashboard from './components/driver/DriverDashboard.jsx';
import ServiceRequests from './components/driver/ServiceRequests.jsx';
import DriverEarnings from './components/driver/DriverEarnings.jsx';
import DriverProfile from './components/driver/DriverProfile.jsx';

// Componentes compartidos
import ExchangeRateDisplay from './components/shared/ExchangeRateDisplay.jsx';
import ProtectedRoute from './components/shared/ProtectedRoute.jsx';
import DemoBanner from './components/shared/DemoBanner.jsx';

// Componentes de utilidad
import LoadingSpinner from './components/shared/LoadingSpinner.jsx';
import ErrorBoundary from './components/shared/ErrorBoundary.jsx';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <OracleProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 flex flex-col">
              <DemoBanner />
              <Header />
              
              <main className="flex-1">
                <Routes>
                  {/* Ruta principal */}
                  <Route path="/" element={<Home />} />
                  
                  {/* Autenticación */}
                  <Route path="/connect" element={<ConnectWallet />} />
                  <Route path="/register" element={<UserRegistration />} />
                  
                  {/* Rutas protegidas del cliente */}
                  <Route 
                    path="/client/*" 
                    element={
                      <ProtectedRoute requiredRole="cliente">
                        <Routes>
                          <Route path="/" element={<ClientDashboard />} />
                          <Route path="/request" element={<RequestService />} />
                          <Route path="/history" element={<ClientHistory />} />
                          <Route path="/profile" element={<ClientProfile />} />
                        </Routes>
                      </ProtectedRoute>
                    } 
                  />
                  
                  {/* Rutas protegidas del chofer */}
                  <Route 
                    path="/driver/*" 
                    element={
                      <ProtectedRoute requiredRole="chofer">
                        <Routes>
                          <Route path="/" element={<DriverDashboard />} />
                          <Route path="/requests" element={<ServiceRequests />} />
                          <Route path="/earnings" element={<DriverEarnings />} />
                          <Route path="/profile" element={<DriverProfile />} />
                        </Routes>
                      </ProtectedRoute>
                    } 
                  />
                  
                  {/* Ruta de tipos de cambio (pública) */}
                  <Route path="/rates" element={<ExchangeRateDisplay />} />
                  
                  {/* Ruta de fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              
              <Footer />
            </div>
          </Router>
        </OracleProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
