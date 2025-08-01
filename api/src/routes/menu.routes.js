// api/src/routes/menu.routes.js
const { Router } = require('express');
const { getMenuDelDiaHoy, setMenuDelDiaHoy } = require('../controllers/menu.controller');
const { protect } = require('../middleware/auth.middleware');

const router = Router();

// Todas estas rutas están protegidas
router.use(protect);

router.get('/dia', getMenuDelDiaHoy);
router.post('/dia', setMenuDelDiaHoy);

module.exports = router;