import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { ArrowLeft, User, Car, Shield, Edit, Save, X, Camera } from 'lucide-react';

const DriverProfile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    license: user?.license || '',
    make: user?.make || '',
    model: user?.model || '',
    year: user?.year || '',
    plate: user?.plate || '',
    color: user?.color || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      license: user?.license || '',
      make: user?.make || '',
      model: user?.model || '',
      year: user?.year || '',
      plate: user?.plate || '',
      color: user?.color || ''
    });
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/driver"
            className="inline-flex items-center space-x-2 text-stellar-600 hover:text-stellar-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver al Dashboard</span>
          </Link>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Mi Perfil</h1>
              <p className="text-gray-600">Gestiona tu información personal y de vehículo</p>
            </div>
            
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors"
              >
                <Edit className="w-4 h-4" />
                <span>Editar</span>
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Guardar</span>
                </button>
                <button
                  onClick={handleCancel}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                  <span>Cancelar</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna izquierda - Información personal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Información personal */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-stellar-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Información Personal</h3>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre Completo
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="Tu nombre completo"
                      />
                    ) : (
                      <p className="text-gray-900">{user?.name || 'No especificado'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="tu@email.com"
                      />
                    ) : (
                      <p className="text-gray-900">{user?.email || 'No especificado'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono
                    </label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="+591 70000000"
                      />
                    ) : (
                      <p className="text-gray-900">{user?.phone || 'No especificado'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Licencia de Conducir
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="license"
                        value={formData.license}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="Número de licencia"
                      />
                    ) : (
                      <p className="text-gray-900">{user?.license || 'No especificado'}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Información del vehículo */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <Car className="w-5 h-5 text-stellar-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Información del Vehículo</h3>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Marca
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="make"
                        value={formData.make}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="Toyota, Honda, etc."
                      />
                    ) : (
                      <p className="text-gray-900">{user?.make || 'No especificado'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Modelo
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="model"
                        value={formData.model}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="Corolla, Civic, etc."
                      />
                    ) : (
                      <p className="text-gray-900">{user?.model || 'No especificado'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Año
                    </label>
                    {isEditing ? (
                      <input
                        type="number"
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="2020"
                        min="1900"
                        max={new Date().getFullYear() + 1}
                      />
                    ) : (
                      <p className="text-gray-900">{user?.year || 'No especificado'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Placa
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="plate"
                        value={formData.plate}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="ABC-123"
                      />
                    ) : (
                      <p className="text-gray-900">{user?.plate || 'No especificado'}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Color
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="color"
                        value={formData.color}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-transparent"
                        placeholder="Blanco, Negro, etc."
                      />
                    ) : (
                      <p className="text-gray-900">{user?.color || 'No especificado'}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Información de cuenta y estadísticas */}
          <div className="space-y-6">
            {/* Información de cuenta */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-stellar-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Información de Cuenta</h3>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Tipo de Usuario</p>
                  <p className="text-gray-900 font-medium">Chofer</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-600">Fecha de Registro</p>
                  <p className="text-gray-900">{formatDate(user?.registrationDate)}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-600">Estado de Cuenta</p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Activo
                  </span>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-gray-600">Clave Pública Stellar</p>
                  <p className="text-xs text-gray-500 font-mono break-all">
                    {user?.publicKey || 'No conectado'}
                  </p>
                </div>
              </div>
            </div>

            {/* Estadísticas rápidas */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Estadísticas Rápidas</h3>
              </div>
              
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Viajes Completados</span>
                  <span className="text-lg font-bold text-gray-900">47</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Calificación Promedio</span>
                  <span className="text-lg font-bold text-gray-900">4.8 ★</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Miembro Desde</span>
                  <span className="text-sm text-gray-900">3 meses</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Último Viaje</span>
                  <span className="text-sm text-gray-900">Hace 2 días</span>
                </div>
              </div>
            </div>

            {/* Acciones rápidas */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Acciones Rápidas</h3>
              </div>
              
              <div className="p-6 space-y-3">
                <Link
                  to="/driver/requests"
                  className="block w-full text-center px-4 py-2 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors"
                >
                  Ver Solicitudes
                </Link>
                
                <Link
                  to="/driver/earnings"
                  className="block w-full text-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Ver Ganancias
                </Link>
                
                <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  Descargar Perfil
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverProfile;
