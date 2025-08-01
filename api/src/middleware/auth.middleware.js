// src/middleware/auth.middleware.js

const jwt = require('jsonwebtoken');
const db = require('../db');

// El middleware 'protect'
const protect = async (req, res, next) => {
  let token;

  // 1. Revisamos si el token viene en las cabeceras y si empieza con "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 2. Si existe, lo extraemos. "Bearer ajsdhasd..." -> "ajsdhasd..."
      token = req.headers.authorization.split(' ')[1];

      // 3. Verificamos el token con nuestro secreto.
      // Si el token es inválido o ha expirado, esto lanzará un error.
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Si el token es válido, 'decoded' contiene el payload (userId, email).
      // Buscamos al usuario en la BD y lo adjuntamos a la petición (req).
      // Excluimos el password_hash por seguridad.
      const userQuery = 'SELECT id, email, fecha_creacion FROM usuarios WHERE id = $1';
      const userResult = await db.query(userQuery, [decoded.userId]);

      if (userResult.rows.length === 0) {
        return res.status(401).json({ error: 'Usuario no encontrado.' });
      }

      req.user = userResult.rows[0];

      // 5. Si todo está bien, llamamos a next() para que continúe al siguiente paso (el controlador de la ruta).
      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ error: 'No autorizado, token inválido.' });
    }
  }

  // Si no hay token en las cabeceras
  if (!token) {
    return res.status(401).json({ error: 'No autorizado, no hay token.' });
  }
};

module.exports = { protect };