import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useOracle } from '../../contexts/OracleContext';
import { ArrowLeft, Car, Clock, MapPin, User, Check, X } from 'lucide-react';

const ServiceRequests = () => {
  const { user } = useAuth();
  const { formatBOBPrice } = useOracle();

  // Solicitudes simuladas
  const [requests, setRequests] = useState([
    {
      id: 1,
      date: '2024-01-21',
      time: '15:30',
      from: 'Centro Comercial',
      to: 'Zona Sur',
      price: 25.00,
      status: 'pending',
      passenger: 'María G.',
      passengers: 1,
      notes: 'Equipaje pequeño'
    },
    {
      id: 2,
      date: '2024-01-21',
      time: '16:00',
      from: 'Aeropuerto',
      to: 'Hotel Centro',
      price: 45.00,
      status: 'pending',
      passenger: 'Juan P.',
      passengers: 2,
      notes: 'Con equipaje'
    },
    {
      id: 3,
      date: '2024-01-21',
      time: '17:15',
      from: 'Universidad',
      to: 'Casa',
      price: 18.00,
      status: 'pending',
      passenger: 'Ana L.',
      passengers: 1,
      notes: 'Sin equipaje'
    }
  ]);

  const handleAccept = (requestId) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'accepted' } : req
    ));
  };

  const handleReject = (requestId) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'accepted':
        return 'Aceptado';
      case 'rejected':
        return 'Rechazado';
      default:
        return 'Desconocido';
    }
  };

  const pendingRequests = requests.filter(req => req.status === 'pending');
  const otherRequests = requests.filter(req => req.status !== 'pending');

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
          
          <h1 className="text-3xl font-bold text-gray-900">Solicitudes de Servicio</h1>
          <p className="text-gray-600">Gestiona las solicitudes de viaje de los clientes</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pendientes</p>
                <p className="text-2xl font-bold text-gray-900">{pendingRequests.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Aceptadas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {requests.filter(req => req.status === 'accepted').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <X className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rechazadas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {requests.filter(req => req.status === 'rejected').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">{requests.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Solicitudes pendientes */}
        {pendingRequests.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm mb-8">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Solicitudes Pendientes</h3>
              <p className="text-sm text-gray-600">Responde a estas solicitudes lo antes posible</p>
            </div>
            
            <div className="divide-y divide-gray-200">
              {pendingRequests.map((request) => (
                <div key={request.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-stellar-100 rounded-full flex items-center justify-center">
                          <Car className="w-5 h-5 text-stellar-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {request.from} → {request.to}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {request.date} a las {request.time}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            <strong>Origen:</strong> {request.from}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            <strong>Destino:</strong> {request.to}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            <strong>Pasajeros:</strong> {request.passengers}
                          </span>
                        </div>
                      </div>
                      
                      {request.notes && (
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-sm text-gray-700">
                            <strong>Notas:</strong> {request.notes}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right ml-6">
                      <p className="text-2xl font-bold text-gray-900 mb-2">
                        {formatBOBPrice ? formatBOBPrice(request.price) : `$${request.price}`}
                      </p>
                      
                      <p className="text-sm text-gray-500 mb-4">Cliente: {request.passenger}</p>
                      
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAccept(request.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                        >
                          Aceptar
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                        >
                          Rechazar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Otras solicitudes */}
        {otherRequests.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Otras Solicitudes</h3>
            </div>
            
            <div className="divide-y divide-gray-200">
              {otherRequests.map((request) => (
                <div key={request.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <Car className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {request.from} → {request.to}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {request.date} a las {request.time}
                          </p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            <strong>Origen:</strong> {request.from}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            <strong>Destino:</strong> {request.to}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            <strong>Pasajeros:</strong> {request.passengers}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right ml-6">
                      <p className="text-2xl font-bold text-gray-900 mb-2">
                        {formatBOBPrice ? formatBOBPrice(request.price) : `$${request.price}`}
                      </p>
                      
                      <p className="text-sm text-gray-500 mb-4">Cliente: {request.passenger}</p>
                      
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {getStatusText(request.status)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {requests.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Car className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay solicitudes</h3>
            <p className="text-gray-600">No hay solicitudes de servicio disponibles en este momento.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceRequests;
