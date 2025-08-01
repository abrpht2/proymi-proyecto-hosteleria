// src/routes/categoria.routes.js

const { Router } = require('express');
const {
  createCategoria,
  getCategorias,
  updateCategoria,
  deleteCategoria,
} = require('../controllers/categoria.controller');
const { protect } = require('../middleware/auth.middleware');

const router = Router();

// --- ¡BUENA PRÁCTICA! ---
// Aplicamos el middleware 'protect' a TODAS las rutas de este archivo a la vez.
// Esto significa que para acceder a cualquier ruta de categorías, el usuario debe estar logueado.
router.use(protect);

router.post('/', createCategoria);      // Crear una categoría
router.get('/', getCategorias);        // Obtener todas mis categorías
router.put('/:id', updateCategoria);   // Actualizar una categoría por su ID
router.delete('/:id', deleteCategoria); // Eliminar una categoría por su ID

module.exports = router;