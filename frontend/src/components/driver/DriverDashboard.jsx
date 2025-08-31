import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOracle } from '../../contexts/OracleContext';
import { Car, Clock, DollarSign, Star, MapPin, Phone } from 'lucide-react';

const DriverDashboard = () => {
  const { user } = useAuth();
  const { formatBOBPrice } = useOracle();

  // Datos simulados del chofer
  const driverStats = {
    totalTrips: 45,
    totalEarnings: 1250.00,
    rating: 4.9,
    memberSince: '2024-01-01',
    activeRequests: 3
  };

  const recentTrips = [
    {
      id: 1,
      date: '2024-01-20',
      from: 'Centro Comercial',
      to: 'Zona Sur',
      price: 25.00,
      status: 'completed',
      passenger: 'María G.'
    },
    {
      id: 2,
      date: '2024-01-18',
      from: 'Aeropuerto',
      to: 'Hotel Centro',
      price: 45.00,
      status: 'completed',
      passenger: 'Juan P.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard del Chofer</h1>
          <p className="text-gray-600">Bienvenido de vuelta, {user?.name}</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total de Viajes</p>
                <p className="text-2xl font-bold text-gray-900">{driverStats.totalTrips}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Ganancias Totales</p>
                <p className="text-2xl font-bold text-gray-900">${driverStats.totalEarnings}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Calificación</p>
                <p className="text-2xl font-bold text-gray-900">{driverStats.rating}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Miembro Desde</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Date(driverStats.memberSince).toLocaleDateString('es-BO')}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Car className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Solicitudes Activas</p>
                <p className="text-2xl font-bold text-gray-900">{driverStats.activeRequests}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
            <div className="space-y-3">
              <Link
                to="/driver/requests"
                className="flex items-center justify-between p-4 bg-stellar-50 border border-stellar-200 rounded-lg hover:bg-stellar-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Car className="w-5 h-5 text-stellar-600" />
                  <span className="font-medium text-stellar-900">Ver Solicitudes</span>
                </div>
                <span className="text-stellar-600">→</span>
              </Link>
              
              <Link
                to="/driver/earnings"
                className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <DollarSign className="w-5 h-5 text-gray-600" />
                  <span className="font-medium text-gray-900">Ver Ganancias</span>
                </div>
                <span className="text-gray-600">→</span>
              </Link>
              
              <Link
                to="/driver/profile"
                className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-600" />
                  <span className="font-medium text-gray-900">Editar Perfil</span>
                </div>
                <span className="text-gray-600">→</span>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Información del Vehículo</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Car className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">
                  <strong>Vehículo:</strong> {user?.vehicleInfo?.make} {user?.vehicleInfo?.model} ({user?.vehicleInfo?.year})
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">
                  <strong>Placa:</strong> {user?.vehicleInfo?.plate || 'No especificada'}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">
                  <strong>Chofer desde:</strong> {new Date(driverStats.memberSince).toLocaleDateString('es-BO')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Viajes recientes */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Viajes Recientes</h3>
            <Link to="/driver/earnings" className="text-stellar-600 hover:text-stellar-700 text-sm font-medium">
              Ver todos →
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentTrips.map((trip) => (
              <div key={trip.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-stellar-100 rounded-full flex items-center justify-center">
                    <Car className="w-5 h-5 text-stellar-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {trip.from} → {trip.to}
                    </p>
                    <p className="text-sm text-gray-500">{trip.date} - Pasajero: {trip.passenger}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {formatBOBPrice ? formatBOBPrice(trip.price) : `$${trip.price}`}
                  </p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Completado
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
