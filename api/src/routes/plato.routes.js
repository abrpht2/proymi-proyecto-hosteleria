// src/routes/plato.routes.js

const { Router } = require('express');
const {
  createPlato,
  getPlatos,
  updatePlato,
  deletePlato,
} = require('../controllers/plato.controller');
const { protect } = require('../middleware/auth.middleware');

const router = Router();

// Protegemos todas las rutas de platos. Solo usuarios logueados pueden acceder.
router.use(protect);

router.post('/', createPlato);
router.get('/', getPlatos);
router.put('/:id', updatePlato);
router.delete('/:id', deletePlato);

module.exports = router;