const { Router } = require('express');
const { getMenuBySlug } = require('../controllers/public.controller');

const router = Router();

// Definimos la ruta. Esto está correcto.
router.get('/menu/:slug', getMenuBySlug);

module.exports = router;