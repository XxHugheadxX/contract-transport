import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOracle } from '../../contexts/OracleContext';
import { ArrowLeft, DollarSign, TrendingUp, Calendar, Car, Download } from 'lucide-react';

const DriverEarnings = () => {
  const { user } = useAuth();
  const { formatBOBPrice } = useOracle();

  // Datos simulados de ganancias
  const [earnings] = useState({
    total: 1250.00,
    thisMonth: 320.00,
    thisWeek: 85.00,
    today: 25.00,
    trips: [
      {
        id: 1,
        date: '2024-01-21',
        time: '15:30',
        from: 'Centro Comercial',
        to: 'Zona Sur',
        price: 25.00,
        status: 'completed',
        passenger: 'María G.',
        rating: 5
      },
      {
        id: 2,
        date: '2024-01-20',
        time: '16:00',
        from: 'Aeropuerto',
        to: 'Hotel Centro',
        price: 45.00,
        status: 'completed',
        passenger: 'Juan P.',
        rating: 4
      },
      {
        id: 3,
        date: '2024-01-19',
        time: '17:15',
        from: 'Universidad',
        to: 'Casa',
        price: 18.00,
        status: 'completed',
        passenger: 'Ana L.',
        rating: 5
      },
      {
        id: 4,
        date: '2024-01-18',
        time: '14:30',
        from: 'Centro',
        to: 'Zona Norte',
        price: 22.00,
        status: 'completed',
        passenger: 'Carlos M.',
        rating: 4
      },
      {
        id: 5,
        date: '2024-01-17',
        time: '19:00',
        from: 'Restaurante',
        to: 'Casa',
        price: 15.00,
        status: 'completed',
        passenger: 'Laura S.',
        rating: 5
      }
    ]
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completado';
      case 'pending':
        return 'Pendiente';
      case 'cancelled':
        return 'Cancelado';
      default:
        return 'Desconocido';
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/driver"
            className="inline-flex items-center space-x-2 text-stellar-600 hover:text-stellar-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver al Dashboard</span>
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900">Mis Ganancias</h1>
          <p className="text-gray-600">Seguimiento de tus ingresos y viajes completados</p>
        </div>

        {/* Resumen de ganancias */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Ganado</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatBOBPrice ? formatBOBPrice(earnings.total) : `$${earnings.total}`}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Este Mes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatBOBPrice ? formatBOBPrice(earnings.thisMonth) : `$${earnings.thisMonth}`}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Esta Semana</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatBOBPrice ? formatBOBPrice(earnings.thisWeek) : `$${earnings.thisWeek}`}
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
                <p className="text-sm font-medium text-gray-600">Hoy</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatBOBPrice ? formatBOBPrice(earnings.today) : `$${earnings.today}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Gráfico de ganancias (simulado) */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Ganancias de la Semana</h3>
            <button className="inline-flex items-center space-x-2 px-4 py-2 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Exportar</span>
            </button>
          </div>
          
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Gráfico de ganancias semanales</p>
              <p className="text-sm text-gray-500">(Simulado - Integrar con librería de gráficos)</p>
            </div>
          </div>
        </div>

        {/* Historial de viajes */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Historial de Viajes</h3>
            <p className="text-sm text-gray-600">Todos los viajes completados y sus ganancias</p>
          </div>
          
          <div className="divide-y divide-gray-200">
            {earnings.trips.map((trip) => (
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
                          {formatDate(trip.date)} a las {trip.time}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">
                        <strong>Cliente:</strong> {trip.passenger}
                      </span>
                      <span className="text-sm text-gray-600">
                        <strong>Calificación:</strong> {renderStars(trip.rating)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right ml-6">
                    <p className="text-2xl font-bold text-gray-900 mb-2">
                      {formatBOBPrice ? formatBOBPrice(trip.price) : `$${trip.price}`}
                    </p>
                    
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                      {getStatusText(trip.status)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Consejos para Maximizar Ganancias</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-stellar-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Mantén tu perfil actualizado y con buenas calificaciones</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-stellar-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Responde rápidamente a las solicitudes de servicio</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-stellar-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Ofrece un servicio de calidad para recibir mejores propinas</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-2 h-2 bg-stellar-600 rounded-full mt-2 flex-shrink-0"></span>
                <span>Mantén tu vehículo en buenas condiciones</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Próximos Pagos</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Pago Semanal</p>
                  <p className="text-sm text-gray-500">Próximo: 28 de Enero</p>
                </div>
                <span className="text-lg font-bold text-gray-900">
                  {formatBOBPrice ? formatBOBPrice(earnings.thisWeek) : `$${earnings.thisWeek}`}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Pago Mensual</p>
                  <p className="text-sm text-gray-500">Próximo: 1 de Febrero</p>
                </div>
                <span className="text-lg font-bold text-gray-900">
                  {formatBOBPrice ? formatBOBPrice(earnings.thisMonth) : `$${earnings.thisMonth}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverEarnings;
