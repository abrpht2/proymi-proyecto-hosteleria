// client/src/components/MenuDelDiaSection.jsx
import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Box, Button, Typography, Modal, Divider, FormControl, RadioGroup, FormControlLabel, Radio, TextField, Paper } from '@mui/material';
import { toast } from 'react-toastify';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90%', sm: 500 },
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: '12px',
};

const MenuDelDiaSection = ({ menuDelDia }) => {
  const { addToCart } = useContext(CartContext);
  const [modalOpen, setModalOpen] = useState(false);
  
  // Estado para guardar las selecciones del cliente
  const [selection, setSelection] = useState({
    primero: null,
    segundo: null,
    postre: null,
    bebida: null,
    notas: '',
  });

  const handleSelectionChange = (tipo, plato) => {
    setSelection(prev => ({ ...prev, [tipo]: plato }));
  };

  const handleAddToCart = () => {
    // Validar que se haya seleccionado al menos un primero y un segundo
    if (!selection.primero || !selection.segundo) {
      toast.warn('Debes seleccionar al menos un primer y un segundo plato.');
      return;
    }
    
    // Construir el producto "Menú del Día" para el carrito
    const descripcionPedido = [
      `1º: ${selection.primero.nombre_plato}`,
      `2º: ${selection.segundo.nombre_plato}`,
      selection.postre ? `Postre: ${selection.postre.nombre_plato}` : 'Sin postre',
      selection.bebida ? `Bebida: ${selection.bebida.nombre_plato}` : 'Sin bebida',
      selection.notas ? `Notas: ${selection.notas}` : ''
    ].filter(Boolean).join(' | ');

    const itemMenuDelDia = {
      id: `menu-del-dia-${Date.now()}`, // ID único para el carrito
      nombre_plato: 'Menú del Día',
      descripcion: descripcionPedido,
      precio: menuDelDia.precio,
    };

    addToCart(itemMenuDelDia);
    setModalOpen(false); // Cerrar el modal
  };

  const renderOpciones = (platos, tipo) => (
    <FormControl component="fieldset" fullWidth margin="normal">
      <Typography variant="h6" gutterBottom>{tipo.charAt(0).toUpperCase() + tipo.slice(1)}s</Typography>
      <RadioGroup
        name={tipo}
        value={selection[tipo]?.id || ''}
        onChange={(e) => handleSelectionChange(tipo, platos.find(p => p.id === parseInt(e.target.value)))}
      >
        {platos.map(plato => (
          <FormControlLabel key={plato.id} value={plato.id} control={<Radio />} label={plato.nombre_plato} />
        ))}
      </RadioGroup>
    </FormControl>
  );

  return (
    <Paper elevation={4} sx={{ p: 4, mb: 8, backgroundColor: 'primary.main', color: 'white' }}>
      <Typography variant="h3" component="h2" align="center" gutterBottom>
        Nuestro Menú del Día
      </Typography>
      <Typography variant="h4" align="center" sx={{ mb: 3 }}>
        {parseFloat(menuDelDia.precio).toFixed(2)}€
      </Typography>
      <Box textAlign="center">
        <Button variant="contained" color="secondary" size="large" onClick={() => setModalOpen(true)}>
          Elige tu Menú
        </Button>
      </Box>
      
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Box sx={modalStyle}>
          <Typography variant="h5" component="h2">Configura tu Menú del Día</Typography>
          <Divider sx={{ my: 2 }} />
          
          {menuDelDia.primeros && renderOpciones(menuDelDia.primeros, 'primero')}
          {menuDelDia.segundos && renderOpciones(menuDelDia.segundos, 'segundo')}
          {menuDelDia.postres && renderOpciones(menuDelDia.postres, 'postre')}
          {menuDelDia.bebidas && renderOpciones(menuDelDia.bebidas, 'bebida')}
          
          <TextField
            label="Añadir notas (alergias, etc.)"
            fullWidth
            multiline
            rows={2}
            value={selection.notas}
            onChange={(e) => setSelection(prev => ({...prev, notas: e.target.value}))}
            margin="normal"
          />

          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
            <Button onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button variant="contained" onClick={handleAddToCart}>Añadir al Pedido</Button>
          </Box>
        </Box>
      </Modal>
    </Paper>
  );
};

export default MenuDelDiaSection;