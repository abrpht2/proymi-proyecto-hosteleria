// client/src/components/Navbar.jsx
import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Drawer, List,
  ListItem, ListItemButton, ListItemText, Box, Paper, BottomNavigation, BottomNavigationAction
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Badge from '@mui/material/Badge';

const Navbar = ({ negocio, onCartClick, onMenuClick }) => {
  const { cartItems } = useContext(CartContext);
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* --- BARRA SUPERIOR (SIMPLIFICADA) --- */}
      <AppBar
        position="sticky"
        elevation={scrolled ? 3 : 0}
        sx={{
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          transition: 'background-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
        }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              color: scrolled ? 'text.primary' : 'white',
              transition: 'color 0.3s ease-in-out',
            }}
          >
            {negocio.nombre_negocio}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* --- BARRA INFERIOR (SOLO EN MÓVIL) --- */}
      <Paper
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: { xs: 'block', lg: 'none' }, // Visible en móvil, oculto en escritorio
        }}
        elevation={3}
      >
        <BottomNavigation showLabels>
          <BottomNavigationAction
            label="Menú"
            icon={<MenuBookIcon />}
            onClick={onMenuClick}
          />
          <BottomNavigationAction
            label="Mi Pedido"
            onClick={onCartClick}
            icon={
              <Badge badgeContent={totalItems} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            }
          />
        </BottomNavigation>
      </Paper>
    </>
  );
};

export default Navbar;