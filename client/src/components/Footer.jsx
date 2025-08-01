// client/src/components/Footer.jsx
import React from 'react';

const Footer = ({ negocio }) => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Columna 1: Nombre del Negocio y Dirección */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold">{negocio.nombre_negocio}</h3>
            <p className="mt-2 text-gray-400">{negocio.direccion}</p>
          </div>

          {/* Columna 2: Contacto (teléfono y WhatsApp) */}
          <div className="md:col-span-1">
            <h4 className="text-lg font-semibold">Contacto</h4>
            <ul className="mt-2 space-y-1">
              <li>
                <span className="text-gray-400">Teléfono para pedidos:</span>
                <br />
                <a href={`tel:${negocio.telefono_whatsapp}`} className="text-amber-500 hover:text-amber-400">
                  {negocio.telefono_whatsapp}
                </a>
              </li>
              <li>
                <span className="text-gray-400">Paga con Bizum al:</span>
                <br />
                <span className="font-semibold">{negocio.numero_bizum || 'No especificado'}</span>
              </li>
            </ul>
          </div>
          
          {/* Columna 3: Horarios (Datos de ejemplo) */}
          <div className="md:col-span-1">
            <h4 className="text-lg font-semibold">Horario</h4>
            <ul className="mt-2 space-y-1 text-gray-400">
              <li>Lunes a Viernes: 08:00 - 23:00</li>
              <li>Sábado: 09:00 - 00:00</li>
              <li>Domingo: Cerrado</li>
            </ul>
            {/* Nota: En un futuro, los horarios podrían venir de la base de datos */}
          </div>
          
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>© {new Date().getFullYear()} {negocio.nombre_negocio}. Todos los derechos reservados.</p>
          <p className="mt-1 text-sm">
            Diseñado y desarrollado por tu marca/nombre
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;