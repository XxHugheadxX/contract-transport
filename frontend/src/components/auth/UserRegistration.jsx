import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { User, Car, Phone, Mail, MapPin, CreditCard, Loader2, ArrowLeft } from 'lucide-react';

const UserRegistration = () => {
  const navigate = useNavigate();
  const { registerUser, isLoading, error } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    // Campos específicos para chofer
    licenseNumber: '',
    vehicleInfo: {
      make: '',
      model: '',
      year: '',
      plate: '',
      color: ''
    }
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('vehicle.')) {
      const vehicleField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        vehicleInfo: {
          ...prev.vehicleInfo,
          [vehicleField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleRoleSelect = (role) => {
    setFormData(prev => ({ ...prev, role }));
    setCurrentStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.role) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    try {
      setIsSubmitting(true);
      await registerUser(formData);
      
      // Redirigir según el rol
      if (formData.role === 'cliente') {
        navigate('/client');
      } else {
        navigate('/driver');
      }
    } catch (err) {
      console.error('Error al registrar usuario:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const goBack = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
      setFormData(prev => ({ ...prev, role: '' }));
    } else {
      navigate('/connect');
    }
  };

  if (isLoading || isSubmitting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stellar-50 to-stellar-100">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-stellar-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-stellar-800 mb-2">
            {isSubmitting ? 'Registrando Usuario...' : 'Cargando...'}
          </h2>
          <p className="text-stellar-600">
            {isSubmitting ? 'Por favor espera mientras procesamos tu registro' : 'Preparando formulario'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stellar-50 to-stellar-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={goBack}
            className="inline-flex items-center space-x-2 text-stellar-600 hover:text-stellar-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Volver</span>
          </button>
          
          <h1 className="text-3xl font-bold text-stellar-900 mb-2">
            Registro de Usuario
          </h1>
          <p className="text-stellar-700">
            Completa tu perfil para comenzar a usar la aplicación
          </p>
        </div>

        {/* Pasos */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep >= 1 ? 'bg-stellar-600 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              1
            </div>
            <div className={`w-2 h-1 rounded ${
              currentStep >= 2 ? 'bg-stellar-600' : 'bg-gray-300'
            }`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep >= 2 ? 'bg-stellar-600 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              2
            </div>
          </div>
        </div>

        {/* Paso 1: Selección de Rol */}
        {currentStep === 1 && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              ¿Qué tipo de usuario eres?
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Cliente */}
              <button
                onClick={() => handleRoleSelect('cliente')}
                className="p-6 border-2 border-gray-200 rounded-xl hover:border-stellar-300 hover:bg-stellar-50 transition-all text-left group"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Cliente</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Solicita servicios de transporte y paga con criptomonedas
                </p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• Solicitar viajes</li>
                  <li>• Ver historial</li>
                  <li>• Gestionar perfil</li>
                  <li>• Pagos en Stellar</li>
                </ul>
              </button>

              {/* Chofer */}
              <button
                onClick={() => handleRoleSelect('chofer')}
                className="p-6 border-2 border-gray-200 rounded-xl hover:border-stellar-300 hover:bg-stellar-50 transition-all text-left group"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                    <Car className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Chofer</h3>
                </div>
                <p className="text-gray-600 mb-4">
                  Ofrece servicios de transporte y recibe pagos en criptomonedas
                </p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• Ver solicitudes</li>
                  <li>• Aceptar/rechazar viajes</li>
                  <li>• Gestionar ganancias</li>
                  <li>• Perfil profesional</li>
                </ul>
              </button>
            </div>
          </div>
        )}

        {/* Paso 2: Formulario de Registro */}
        {currentStep === 2 && (
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Completa tu Perfil
            </h2>

            {/* Información Básica */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre Completo *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                    placeholder="Tu nombre completo"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                    placeholder="+591 70000000"
                  />
                </div>
              </div>

              {/* Campos específicos para chofer */}
              {formData.role === 'chofer' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número de Licencia
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                        placeholder="Número de licencia de conducir"
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Información del Vehículo</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Marca</label>
                        <input
                          type="text"
                          name="vehicle.make"
                          value={formData.vehicleInfo.make}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                          placeholder="Toyota"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Modelo</label>
                        <input
                          type="text"
                          name="vehicle.model"
                          value={formData.vehicleInfo.model}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                          placeholder="Corolla"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Año</label>
                        <input
                          type="number"
                          name="vehicle.year"
                          value={formData.vehicleInfo.year}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                          placeholder="2020"
                          min="1900"
                          max="2024"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Placa</label>
                        <input
                          type="text"
                          name="vehicle.plate"
                          value={formData.vehicleInfo.plate}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                          placeholder="ABC-123"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                        <input
                          type="text"
                          name="vehicle.color"
                          value={formData.vehicleInfo.color}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-stellar-500 focus:border-stellar-500"
                          placeholder="Blanco"
                        />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Botones */}
            <div className="flex space-x-4 pt-6">
              <button
                type="button"
                onClick={goBack}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Volver
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-stellar-600 text-white rounded-lg hover:bg-stellar-700 transition-colors font-medium"
              >
                Completar Registro
              </button>
            </div>

            {/* Mensaje de Error */}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default UserRegistration;
