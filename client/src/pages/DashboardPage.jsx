import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import CategoryManager from '../components/CategoryManager';
import PlatoManager from '../components/PlatoManager';
import MenuDelDiaManager from '../components/MenuDelDiaManager';

import { getCategorias, getPlatos, getMenuDelDia } from '../services/apiService';
import { toast } from 'react-toastify';

import {
  AppBar, Toolbar, Typography, Button, Box, Drawer,
  List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Divider, CssBaseline, CircularProgress
} from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import TodayIcon from '@mui/icons-material/Today';

const drawerWidth = 240;

const DashboardPage = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const { isLoading: isAuthLoading } = useContext(AuthContext);
  
  const [activeView, setActiveView] = useState('menuDelDia');
  
  const [categories, setCategories] = useState([]);
  const [platos, setPlatos] = useState([]);
  const [menuDelDia, setMenuDelDia] = useState(null);
  const [loadingData, setLoadingData] = useState(true);

  const refreshData = async () => {
    try {
      setLoadingData(true);
      const [categoriasRes, platosRes, menuDelDiaRes] = await Promise.all([
        getCategorias(),
        getPlatos(),
        getMenuDelDia(),
      ]);
      setCategories(categoriasRes.data);
      setPlatos(platosRes.data);
      setMenuDelDia(menuDelDiaRes.data);
    } catch (err) {
      toast.error('No se pudieron recargar los datos del menú.');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (isAuthLoading) return;
    refreshData();
  }, [isAuthLoading]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const drawer = (
    <div>
      <Toolbar />
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton selected={activeView === 'menuDelDia'} onClick={() => setActiveView('menuDelDia')}>
            <ListItemIcon><TodayIcon /></ListItemIcon>
            <ListItemText primary="Menú del Día" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton selected={activeView === 'platos'} onClick={() => setActiveView('platos')}>
            <ListItemIcon><RestaurantMenuIcon /></ListItemIcon>
            <ListItemText primary="Gestionar Platos" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton selected={activeView === 'categorias'} onClick={() => setActiveView('categorias')}>
            <ListItemIcon><CategoryIcon /></ListItemIcon>
            <ListItemText primary="Gestionar Categorías" />
          </ListItemButton>
        </ListItem>
      </List>
    </div>
  );

  const renderActiveView = () => {
    if (loadingData) {
      return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }
    switch(activeView) {
      case 'menuDelDia':
        return <MenuDelDiaManager allPlatos={platos} initialMenuData={menuDelDia} onDataChange={refreshData} />;
      case 'platos':
        return <PlatoManager initialPlatos={platos} categories={categories} refreshData={refreshData} />;
      case 'categorias':
        return <CategoryManager initialCategories={categories} refreshData={refreshData} />;
      default:
        return null;
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>Panel de Administración</Typography>
          <Button color="inherit" onClick={handleLogout}>Cerrar Sesión</Button>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" sx={{ width: drawerWidth, flexShrink: 0, '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' } }} anchor="left">
        {drawer}
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}>
        <Toolbar />
        {renderActiveView()}
      </Box>
    </Box>
  );
};

export default DashboardPage;