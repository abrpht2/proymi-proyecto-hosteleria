import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { getPublicMenu } from '../services/apiService';
import { CartContext } from '../context/CartContext';
import Cart from '../components/Cart';
import HeroSection from '../components/HeroSection';
import MenuSection from '../components/MenuSection';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MenuDelDiaSection from '../components/MenuDelDiaSection';
import {
  Drawer, Box, CircularProgress, Typography, Fab,
  List, ListItem, ListItemButton, ListItemText
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const MenuPage = () => {
  const { slug } = useParams();
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { cartItems } = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuDrawerOpen, setIsMenuDrawerOpen] = useState(false);

  useEffect(() => {
    const fetchMenu = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        setError(null);
        const response = await getPublicMenu(slug);
        setMenuData(response.data);
      } catch (err) {
        setError('No se pudo encontrar el menú. Por favor, verifica la URL.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <Typography variant="h5" color="error">{error}</Typography>
      </div>
    );
  }

  const categoriesForDrawer = menuData?.carta?.filter(cat => cat.platos && cat.platos.length > 0) || [];
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleScrollToCategory = (categoryId) => {
    setIsMenuDrawerOpen(false);
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="text-gray-800 bg-gray-50">
      <Navbar
        negocio={menuData}
        onCartClick={() => setIsCartOpen(true)}
        onMenuClick={() => setIsMenuDrawerOpen(true)}
      />
      
      <div className="-mt-16">
        <HeroSection negocio={menuData} />
      </div>

      <main>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              
              {menuData.menu_del_dia && (
                <MenuDelDiaSection menuDelDia={menuData.menu_del_dia} />
              )}
              
              <MenuSection carta={menuData.carta} />

            </div>
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-24 rounded-lg bg-white shadow-lg">
                <Cart negocio={menuData} />
              </div>
            </aside>
          </div>
        </div>
      </main>
      
      <Footer negocio={menuData} />

      {/* Carrito Flotante para Móviles */}
      {totalItems > 0 && (
        <div className="lg:hidden fixed bottom-6 right-6 z-50">
          <Fab 
            variant="extended" 
            color="secondary" 
            aria-label="ver-pedido"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCartIcon sx={{ mr: 1 }} />
            Ver Pedido ({totalItems})
          </Fab>
        </div>
      )}

      {/* Drawer para el Carrito (se activa desde la TopNav o la BottomNav) */}
      <Drawer anchor="right" open={isCartOpen} onClose={() => setIsCartOpen(false)}>
        <Box sx={{ width: { xs: '90vw', sm: 400 } }} role="presentation">
          <Cart negocio={menuData} />
        </Box>
      </Drawer>

      {/* Drawer para el Menú de Categorías (se activa desde la BottomNav) */}
      <Drawer anchor="bottom" open={isMenuDrawerOpen} onClose={() => setIsMenuDrawerOpen(false)}>
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>Secciones del Menú</Typography>
          <List>
            {/* Usamos las categorías de la carta para los enlaces de scroll */}
            {categoriesForDrawer.map((cat) => (
              <ListItem key={cat.id} disablePadding>
                <ListItemButton onClick={() => handleScrollToCategory(cat.id)}>
                  <ListItemText primary={cat.nombre_categoria} sx={{ textAlign: 'center' }} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </div>
  );
};

export default MenuPage;