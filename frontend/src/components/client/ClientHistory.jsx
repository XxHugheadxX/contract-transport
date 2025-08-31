import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOracle } from '../../contexts/OracleContext';
import { ArrowLeft, Car, Clock, Star, MapPin } from 'lucide-react';

const ClientHistory = () => {
  const { user } = useAuth();
  const { formatBOBPrice } = useOracle();

  // Historial simulado
  const tripHistory = [
    {
      id: 1,
      date: '2024-01-20',
      time: '14:30',
      from: 'Centro Comercial',
      to: 'Zona Sur',
      price: 25.00,
      status: 'completed',
      driver: 'Carlos M.',
      rating: 5,
      notes: 'Excelente servicio, muy puntual'
    },
    {
      id: 2,
      date: '2024-01-18',
      time: '09:15',
      from: 'Aeropuerto',
      to: 'Hotel Centro',
      price: 45.00,
      status: 'completed',
      driver: 'Ana L.',
      rating: 4,
      notes: 'Buen viaje, conductor amable'
    },
    {
      id: 3,
      date: '2024-01-15',
      time: '18:45',
      from: 'Universidad',
      to: 'Casa',
      price: 18.00,
      status: 'completed',
      driver: 'Roberto S.',
      rating: 5,
      notes: 'Servicio rápido y eficiente'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completado';
      case 'cancelled':
        return 'Cancelado';
      case 'in_progress':
        return 'En Progreso';
      default:
        return 'Desconocido';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/client"
            className="inline-flex items-center space-x-2 text-stellar-600 hover:text-stellar-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver al Dashboard</span>
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900">Historial de Viajes</h1>
          <p className="text-gray-600">Revisa todos tus viajes anteriores</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total de Viajes</p>
                <p className="text-2xl font-bold text-gray-900">{tripHistory.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Calificación Promedio</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(tripHistory.reduce((sum, trip) => sum + trip.rating, 0) / tripHistory.length).toFixed(1)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Último Viaje</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Date(tripHistory[0]?.date).toLocaleDateString('es-BO')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de viajes */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Todos los Viajes</h3>
          </div>
          
          <div className="divide-y divide-gray-200">
            {tripHistory.map((trip) => (
              <div key={trip.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-stellar-100 rounded-full flex items-center justify-center">
                        <Car className="w-5 h-5 text-stellar-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {trip.from} → {trip.to}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {new Date(trip.date).toLocaleDateString('es-BO')} a las {trip.time}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          <strong>Origen:</strong> {trip.from}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          <strong>Destino:</strong> {trip.to}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm text-gray-600">
                          <strong>Calificación:</strong> {trip.rating}/5
                        </span>
                      </div>
                    </div>
                    
                    {trip.notes && (
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-sm text-gray-700">
                          <strong>Notas:</strong> {trip.notes}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-right ml-6">
                    <div className="mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                        {getStatusText(trip.status)}
                      </span>
                    </div>
                    
                    <p className="text-2xl font-bold text-gray-900">
                      {formatBOBPrice ? formatBOBPrice(trip.price) : `$${trip.price}`}
                    </p>
                    
                    <p className="text-sm text-gray-500">Conductor: {trip.driver}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientHistory;
