// src/controllers/auth.controller.js

const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// La función que se encargará de la lógica del registro
const register = async (req, res) => {
  // 1. Obtenemos los datos del cuerpo de la petición
  const { email, password, nombre_negocio, telefono_whatsapp } = req.body;

  // 2. Validación básica de los datos
  if (!email || !password || !nombre_negocio || !telefono_whatsapp) {
    return res.status(400).json({
      error: 'Todos los campos son obligatorios (email, password, nombre_negocio, telefono_whatsapp)',
    });
  }

  try {
    // 3. Hashear (encriptar) la contraseña para no guardarla en texto plano
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    
    // 4. Crear el slug para la URL del negocio (ej. "Bar Pepe" -> "bar-pepe")
    const slug = nombre_negocio.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    // 5. Iniciar una transacción de la base de datos
    // Esto asegura que o se crean el usuario Y el negocio, o no se crea ninguno.
    await db.query('BEGIN');

    // 6. Insertar el nuevo usuario en la tabla 'usuarios'
    const usuarioQuery = `
      INSERT INTO usuarios (email, password_hash)
      VALUES ($1, $2)
      RETURNING id;
    `;
    const usuarioResult = await db.query(usuarioQuery, [email, password_hash]);
    const nuevoUsuarioId = usuarioResult.rows[0].id;

    // 7. Insertar el nuevo negocio en la tabla 'negocios', vinculado al usuario recién creado
    const negocioQuery = `
      INSERT INTO negocios (id_usuario, nombre_negocio, slug, telefono_whatsapp)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const negocioResult = await db.query(negocioQuery, [nuevoUsuarioId, nombre_negocio, slug, telefono_whatsapp]);
    
    // 8. Si todo ha ido bien, confirmamos la transacción
    await db.query('COMMIT');

    // 9. Enviamos una respuesta de éxito
    res.status(201).json({
      message: 'Usuario y negocio registrados exitosamente.',
      usuario: { id: nuevoUsuarioId, email: email },
      negocio: negocioResult.rows[0],
    });

  } catch (error) {
    // 10. Si algo falla, revertimos la transacción para no dejar datos a medias
    await db.query('ROLLBACK');
    console.error('Error en el registro:', error);

    // Manejar error de email duplicado
    if (error.code === '23505') { // '23505' es el código de error de PostgreSQL para "unique violation"
      return res.status(409).json({ error: 'El correo electrónico ya está en uso.' });
    }

    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

module.exports = {
  register,
};
const login = async (req, res) => {
  // 1. Obtenemos email y password del cuerpo de la petición
  const { email, password } = req.body;

  // 2. Validación básica
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son obligatorios.' });
  }

  try {
    // 3. Buscamos al usuario en la base de datos por su email
    const userQuery = 'SELECT * FROM usuarios WHERE email = $1';
    const userResult = await db.query(userQuery, [email]);

    // 4. Si no encontramos ningún usuario, devolvemos un error
    if (userResult.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas.' }); // Usamos un mensaje genérico por seguridad
    }

    const user = userResult.rows[0];

    // 5. Comparamos la contraseña enviada con la contraseña hasheada en la BD
    const isMatch = await bcrypt.compare(password, user.password_hash);

    // 6. Si las contraseñas no coinciden, devolvemos un error
    if (!isMatch) {
      return res.status(401).json({ error: 'Credenciales inválidas.' });
    }

    // 7. Si todo es correcto, creamos el payload para el token
    // El payload es la información que queremos guardar dentro del token
    const payload = {
      userId: user.id,
      email: user.email
    };

    // 8. Firmamos el token con nuestro secreto y definimos una expiración
    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '7d' } // El token será válido por 7 días
    );

    // 9. Enviamos el token al cliente
    res.status(200).json({
      message: 'Inicio de sesión exitoso.',
      token: token,
    });

  } catch (error) {
    console.error('Error en el login:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};


// --- MODIFICA LA LÍNEA DE EXPORTACIÓN ---
module.exports = {
  register,
  login, // <-- Añadimos la nueva función
};