import React, { useState, useEffect } from 'react';
import { createCategoria, deleteCategoria, updateCategoria } from '../services/apiService';
import {
  Box, Button, TextField, IconButton,
  Typography, Paper, Modal, Fab
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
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

const CategoryManager = ({ initialCategories, refreshData }) => {
  const [categories, setCategories] = useState(initialCategories || []);
  const [modalOpen, setModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    setCategories(initialCategories || []);
  }, [initialCategories]);

  const handleOpenModal = (category = null) => {
    setEditingCategory(category);
    setNewCategoryName(category ? category.nombre_categoria : '');
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingCategory(null);
    setNewCategoryName('');
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      if (editingCategory) {
        await updateCategoria(editingCategory.id, { nombre_categoria: newCategoryName });
        toast.success('Categoría actualizada.');
      } else {
        await createCategoria(newCategoryName);
        toast.success('Categoría creada con éxito.');
      }
      handleCloseModal();
      await refreshData();
    } catch (err) {
      toast.error('Error al guardar la categoría.');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('¿Estás seguro?')) {
      try {
        await deleteCategoria(id);
        toast.success('Categoría eliminada.');
        await refreshData();
      } catch (err) {
        toast.error('Error al eliminar la categoría.');
      }
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 2, height: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">Gestionar Categorías</Typography>
        <Fab color="primary" size="small" aria-label="add" onClick={() => handleOpenModal()}>
          <AddIcon />
        </Fab>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        {categories.map((cat) => (
          <Box key={cat.id} sx={{ display: 'flex', alignItems: 'center', gap: 0.5, border: '1px solid #e0e0e0', borderRadius: '16px', pl: 1.5, '&:hover': { boxShadow: 2 } }}>
            <Typography sx={{ fontWeight: 500 }}>
              {cat.nombre_categoria}
            </Typography>
            <IconButton size="small" onClick={() => handleOpenModal(cat)} aria-label="editar">
              <EditIcon sx={{ fontSize: 18 }} />
            </IconButton>
            <IconButton size="small" onClick={() => handleDeleteCategory(cat.id)} aria-label="eliminar">
              <DeleteIcon sx={{ fontSize: 18 }} color="error" />
            </IconButton>
          </Box>
        ))}
      </Box>
      <Modal open={modalOpen} onClose={handleCloseModal}>
        <Box sx={modalStyle} component="form" onSubmit={handleSaveCategory}>
          <Typography variant="h6" component="h2">{editingCategory ? 'Editar' : 'Nueva'} Categoría</Typography>
          <TextField
            margin="normal" required fullWidth label="Nombre de la categoría"
            value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} autoFocus
          />
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button onClick={handleCloseModal}>Cancelar</Button>
            <Button type="submit" variant="contained">Guardar</Button>
          </Box>
        </Box>
      </Modal>
    </Paper>
  );
};

export default CategoryManager;