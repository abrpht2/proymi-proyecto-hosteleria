import React, { useState, useEffect } from 'react';
import { createPlato, deletePlato, updatePlato } from '../services/apiService';
import {
  Box, Button, TextField, Select, MenuItem, FormControl, InputLabel,
  Typography, Paper, Modal, Fab, Grid, Card, CardContent, CardActions, CardMedia
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: '8px',
};

const PlatoManager = ({ initialPlatos, categories, refreshData }) => {
  const [platos, setPlatos] = useState(initialPlatos || []);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlato, setEditingPlato] = useState(null);
  const initialPlatoState = {
    nombre_plato: '',
    descripcion: '',
    precio: '',
    id_categoria: '',
    imagen_url: '',
  };
  const [platoData, setPlatoData] = useState(initialPlatoState);

  // Sincroniza el estado local si las props del padre cambian
  useEffect(() => {
    setPlatos(initialPlatos || []);
  }, [initialPlatos]);

  const handleOpenModal = (plato = null) => {
    setEditingPlato(plato);
    setPlatoData(plato ? { ...plato } : initialPlatoState);
    setModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingPlato(null);
    setPlatoData(initialPlatoState);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPlatoData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSavePlato = async (e) => {
    e.preventDefault();
    if (!platoData.nombre_plato || !platoData.precio || !platoData.id_categoria) {
      return toast.warn('Nombre, precio y categoría son obligatorios.');
    }
    try {
      if (editingPlato) {
        await updatePlato(editingPlato.id, platoData);
        toast.success('Plato actualizado.');
      } else {
        await createPlato(platoData);
        toast.success('Plato creado con éxito.');
      }
      handleCloseModal();
      await refreshData();
    } catch (err) {
      toast.error('Error al guardar el plato.');
    }
  };

  const handleDeletePlato = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este plato?')) {
      try {
        await deletePlato(id);
        toast.success('Plato eliminado.');
        await refreshData();
      } catch (err) {
        toast.error('Error al eliminar el plato.');
      }
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 2, height: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">Gestionar Platos</Typography>
        <Fab color="primary" size="small" aria-label="add-plato" onClick={() => handleOpenModal()}>
          <AddIcon />
        </Fab>
      </Box>

      <Grid container spacing={2}>
        {platos.map((plato) => (
          <Grid item xs={12} sm={6} lg={4} key={plato.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="140"
                image={plato.imagen_url || 'https://via.placeholder.com/300x140.png?text=Sin+Imagen'}
                alt={plato.nombre_plato}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="div">{plato.nombre_plato}</Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  {categories.find(c => c.id === plato.id_categoria)?.nombre_categoria || 'Sin categoría'}
                </Typography>
                <Typography variant="body2">{plato.descripcion || 'Sin descripción'}</Typography>
                <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>{parseFloat(plato.precio).toFixed(2)}€</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => handleOpenModal(plato)}>Editar</Button>
                <Button size="small" color="error" onClick={() => handleDeletePlato(plato.id)}>Eliminar</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      <Modal open={modalOpen} onClose={handleCloseModal}>
        <Box sx={modalStyle} component="form" onSubmit={handleSavePlato}>
          <Typography variant="h6" component="h2">{editingPlato ? 'Editar' : 'Nuevo'} Plato</Typography>
          <TextField margin="normal" required fullWidth label="Nombre del plato" name="nombre_plato" value={platoData.nombre_plato} onChange={handleInputChange} autoFocus />
          <TextField margin="normal" fullWidth label="Descripción" name="descripcion" value={platoData.descripcion} onChange={handleInputChange} />
          <TextField margin="normal" required fullWidth label="Precio" name="precio" type="number" inputProps={{ step: "0.01" }} value={platoData.precio} onChange={handleInputChange} />
          <TextField margin="normal" fullWidth label="URL de la imagen (opcional)" name="imagen_url" value={platoData.imagen_url || ''} onChange={handleInputChange} />
          <FormControl margin="normal" required fullWidth>
            <InputLabel>Categoría</InputLabel>
            <Select name="id_categoria" value={platoData.id_categoria} label="Categoría" onChange={handleInputChange}>
              {categories.map(cat => <MenuItem key={cat.id} value={cat.id}>{cat.nombre_categoria}</MenuItem>)}
            </Select>
          </FormControl>
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button onClick={handleCloseModal}>Cancelar</Button>
            <Button type="submit" variant="contained">Guardar</Button>
          </Box>
        </Box>
      </Modal>
    </Paper>
  );
};

export default PlatoManager;