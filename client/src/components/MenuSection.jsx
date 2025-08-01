import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { motion } from 'framer-motion';

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

// Recibe la prop 'carta' desde MenuPage.jsx
const MenuSection = ({ carta }) => {
  const { addToCart } = useContext(CartContext);

  // Filtramos para asegurarnos de no intentar renderizar categorías sin platos
  const categoriesWithPlatos = carta.filter(cat => cat.platos && cat.platos.length > 0);

  return (
    <div className="space-y-16">
      {categoriesWithPlatos.map((categoria) => (
        <motion.section 
          key={categoria.id} 
          id={`category-${categoria.id}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <div className="mx-auto max-w-2xl lg:max-w-4xl">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {categoria.nombre_categoria}
            </motion.h2>
            <div className="mt-8 flow-root">
              <div className="-my-8 divide-y divide-gray-200">
                {categoria.platos.map((plato) => (
                  <motion.div variants={itemVariants} key={plato.id} className="py-8 flex flex-col md:flex-row gap-6">
                    
                    <div className="md:w-32 md:h-32 w-full h-48 flex-shrink-0">
                      <img 
                        src={plato.imagen_url || 'https://via.placeholder.com/300x300.png?text=Plato'} 
                        alt={plato.nombre_plato} 
                        className="h-full w-full rounded-lg object-cover shadow-md" 
                      />
                    </div>
                    
                    <div className="flex-grow">
                      <h3 className="text-xl font-semibold text-gray-800">{plato.nombre_plato}</h3>
                      <p className="mt-1 text-base text-gray-600">{plato.descripcion}</p>
                    </div>
                    
                    <div className="flex-shrink-0 flex md:flex-row items-center justify-between md:justify-start gap-4 mt-4 md:mt-0 md:flex-col md:items-end">
                      <p className="text-xl font-bold text-indigo-700 w-24 text-right">
                        {parseFloat(plato.precio).toFixed(2)}€
                      </p>
                      <button
                        onClick={() => addToCart(plato)}
                        className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-all duration-300 hover:scale-110"
                        aria-label={`Añadir ${plato.nombre_plato} al pedido`}
                      >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      </button>
                    </div>

                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      ))}
    </div>
  );
};

export default MenuSection;