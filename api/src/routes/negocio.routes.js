// src/routes/negocio.routes.js

const { Router } = require('express');
const { getMiNegocio, updateMiNegocio } = require('../controllers/negocio.controller');
const { protect } = require('../middleware/auth.middleware');

const router = Router();

// Todas las rutas aquí dentro requerirán un token válido,
// porque aplicamos el middleware 'protect' a cada una.
router.get('/mi-negocio', protect, getMiNegocio);
router.put('/mi-negocio', protect, updateMiNegocio);

module.exports = router;