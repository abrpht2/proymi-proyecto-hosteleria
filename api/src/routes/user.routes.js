// src/routes/user.routes.js

const { Router } = require('express');
const { getMyProfile } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware'); // <-- Importamos al portero

const router = Router();

// --- APLICAMOS LA MAGIA AQUÍ ---
// La ruta GET a '/profile' primero pasará por el middleware 'protect'.
// Si 'protect' dice que sí (llama a next()), entonces se ejecutará 'getMyProfile'.
router.get('/profile', protect, getMyProfile);

module.exports = router;