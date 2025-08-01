import React, { useState, useEffect } from 'react';
import { setMenuDelDia, deleteMenuDelDia } from '../services/apiService';
import { 
  Box, Button, TextField, Typography, Paper, 
  Grid, List, ListItem, ListItemText, Checkbox, 
  Divider 
} from '@mui/material';
import { toast } from 'react-toastify';

const MenuDelDiaManager = ({ allPlatos, initialMenuData, onDataChange }) => {
  const [menuDelDia, setMenuDelDia] = useState({
    id: null, precio: '', primeros_ids: [], segundos_ids: [], postres_ids: [], bebidas_ids: [],
  });
  
  useEffect(() => {
    if (initialMenuData) {
      setMenuDelDia({
        id: initialMenuData.id || null,
        precio: initialMenuData.precio || '',
        primeros_ids: initialMenuData.primeros_ids || [],
        segundos_ids: initialMenuData.segundos_ids || [],
        postres_ids: initialMenuData.postres_ids || [],
        bebidas_ids: initialMenuData.bebidas_ids || [],
      });
    } else {
      setMenuDelDia({ id: null, precio: '', primeros_ids: [], segundos_ids: [], postres_ids: [], bebidas_ids: [] });
    }
  }, [initialMenuData]);

  const handleTogglePlato = (tipo, platoId) => {
    const currentIds = menuDelDia[tipo] || [];
    const newIds = currentIds.includes(platoId)
      ? currentIds.filter(id => id !== platoId)
      : [...currentIds, platoId];
    setMenuDelDia(prev => ({ ...prev, [tipo]: newIds }));
  };

  const handleSaveMenu = async () => {
    if (!menuDelDia.precio) {
      return toast.warn("Por favor, establece un precio para el menú.");
    }
    try {
      const payload = {
        precio: menuDelDia.precio,
        primeros: menuDelDia.primeros_ids,
        segundos: menuDelDia.segundos_ids,
        postres: menuDelDia.postres_ids,
        bebidas: menuDelDia.bebidas_ids,
      };
      await setMenuDelDia(payload);
      toast.success("Menú del Día guardado con éxito.");
      onDataChange();
    } catch (err) {
      toast.error("Error al guardar el Menú del Día.");
    }
  };

  const handleDeleteMenu = async () => {
    if (!menuDelDia.id) return toast.info('No hay Menú del Día para eliminar.');
    if (window.confirm('¿Estás seguro?')) {
      try {
        await deleteMenuDelDia(menuDelDia.id);
        toast.success('Menú del Día eliminado.');
        onDataChange();
      } catch (err) {
        toast.error('Error al eliminar el Menú del Día.');
      }
    }
  };

  const renderSelector = (titulo, tipo) => (
    <Paper sx={{ p: 2, height: 350, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h6">{titulo}</Typography>
      <List dense sx={{ flexGrow: 1 }}>
        {allPlatos.map(plato => (
          <ListItem key={`${tipo}-${plato.id}`} dense disablePadding>
            <Checkbox
              edge="start"
              checked={(menuDelDia[tipo] || []).includes(plato.id)}
              onChange={() => handleTogglePlato(tipo, plato.id)}
            />
            <ListItemText primary={plato.nombre_plato} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Configurar Menú del Día para Hoy
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Box sx={{ mb: 3 }}>
        <TextField
          label="Precio del Menú (€)" type="number" variant="outlined"
          inputProps={{ step: "0.01" }} value={menuDelDia.precio}
          onChange={(e) => setMenuDelDia(prev => ({ ...prev, precio: e.target.value }))}
          required
        />
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>{renderSelector('Primeros Platos', 'primeros_ids')}</Grid>
        <Grid item xs={12} sm={6} md={3}>{renderSelector('Segundos Platos', 'segundos_ids')}</Grid>
        <Grid item xs={12} sm={6} md={3}>{renderSelector('Postres', 'postres_ids')}</Grid>
        <Grid item xs={12} sm={6} md={3}>{renderSelector('Bebidas', 'bebidas_ids')}</Grid>
      </Grid>
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button variant="outlined" color="error" onClick={handleDeleteMenu} disabled={!menuDelDia.id}>
          Eliminar Menú de Hoy
        </Button>
        <Button variant="contained" color="primary" onClick={handleSaveMenu}>
          {menuDelDia.id ? 'Actualizar Menú' : 'Guardar Menú'}
        </Button>
      </Box>
    </Paper>
  );
};

export default MenuDelDiaManager;