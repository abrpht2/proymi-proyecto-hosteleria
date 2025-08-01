import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token, isLoading } = useContext(AuthContext);

  // Si la autenticación aún se está cargando, podemos mostrar un spinner o nada
  if (isLoading) {
    return <div>Cargando...</div>;
  }

  // Si ya terminó de cargar y no hay token, redirigimos al login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Si terminó de cargar y hay token, mostramos la página
  return children;
};

export default ProtectedRoute;