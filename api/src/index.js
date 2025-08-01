// api/src/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const negocioRoutes = require('./routes/negocio.routes');
const categoriaRoutes = require('./routes/categoria.routes');
const platoRoutes = require('./routes/plato.routes');
const publicRoutes = require('./routes/public.routes');
const menuRoutes = require('./routes/menu.routes'); // <-- [NUEVO]

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3001;

// Rutas de la API
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/negocios', negocioRoutes);
app.use('/api/v1/categorias', categoriaRoutes);
app.use('/api/v1/platos', platoRoutes);
app.use('/api/v1/publico', publicRoutes);
app.use('/api/v1/menu-del-dia', menuRoutes); // <-- [NUEVO]

app.get('/', (req, res) => res.send('El servidor está funcionando!'));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
  db.query('SELECT NOW()').then(res => console.log('✅ Conexión a BD exitosa:', res.rows[0].now))
    .catch(err => console.error('❌ Error de conexión a BD:', err));
});