// client/src/components/HeroSection.jsx
import React from 'react';

const HeroSection = ({ negocio }) => {
  // En un futuro, aquí podrías tener una imagen de fondo configurable por negocio
  const heroImageUrl = "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop";

  return (
    <div
      className="relative h-96 md:h-[500px] bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${heroImageUrl})` }}
    >
      {/* Capa oscura para mejorar la legibilidad del texto */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      <div className="relative text-center p-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg">
          {negocio.nombre_negocio}
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md">
          {negocio.direccion || "Bienvenidos a nuestro restaurante"}
        </p>
      </div>
    </div>
  );
};

export default HeroSection;