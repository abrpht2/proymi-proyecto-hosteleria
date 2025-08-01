// src/controllers/negocio.controller.js

const db = require('../db');

// --- OBTENER MI NEGOCIO ---
const getMiNegocio = async (req, res) => {
  try {
    // Gracias al middleware 'protect', tenemos el id del usuario en req.user.id
    const idUsuario = req.user.id;

    // Buscamos el negocio que pertenece a este usuario
    const negocioQuery = 'SELECT * FROM negocios WHERE id_usuario = $1';
    const negocioResult = await db.query(negocioQuery, [idUsuario]);

    // Si por alguna razón el usuario no tiene un negocio, devolvemos un error
    if (negocioResult.rows.length === 0) {
      return res.status(404).json({ error: 'No se encontró un negocio para este usuario.' });
    }

    res.status(200).json(negocioResult.rows[0]);
  } catch (error) {
    console.error('Error al obtener el negocio:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};


// --- ACTUALIZAR MI NEGOCIO ---
const updateMiNegocio = async (req, res) => {
  try {
    const idUsuario = req.user.id;
    const { nombre_negocio, telefono_whatsapp, numero_bizum, direccion } = req.body;

    // Buscamos el ID del negocio para usarlo en la actualización
    const negocioIdQuery = 'SELECT id FROM negocios WHERE id_usuario = $1';
    const negocioIdResult = await db.query(negocioIdQuery, [idUsuario]);

    if (negocioIdResult.rows.length === 0) {
      return res.status(404).json({ error: 'Negocio no encontrado.' });
    }
    const negocioId = negocioIdResult.rows[0].id;
    
    // Construimos la consulta de actualización dinámicamente
    // para solo actualizar los campos que nos envían.
    const fields = [];
    const values = [];
    let queryIndex = 1;

    if (nombre_negocio) {
      fields.push(`nombre_negocio = $${queryIndex++}`);
      values.push(nombre_negocio);
    }
    if (telefono_whatsapp) {
      fields.push(`telefono_whatsapp = $${queryIndex++}`);
      values.push(telefono_whatsapp);
    }
    if (numero_bizum) {
      fields.push(`numero_bizum = $${queryIndex++}`);
      values.push(numero_bizum);
    }
    if (direccion) {
      fields.push(`direccion = $${queryIndex++}`);
      values.push(direccion);
    }

    // Si no nos envían ningún campo para actualizar, no hacemos nada
    if (fields.length === 0) {
      return res.status(400).json({ error: 'No se proporcionaron campos para actualizar.' });
    }

    // El último valor en nuestro array de 'values' será el id del negocio para el WHERE
    values.push(negocioId);

    const updateQuery = `
      UPDATE negocios
      SET ${fields.join(', ')}
      WHERE id = $${queryIndex}
      RETURNING *;
    `;

    const result = await db.query(updateQuery, values);

    res.status(200).json({
      message: 'Negocio actualizado exitosamente.',
      negocio: result.rows[0],
    });

  } catch (error) {
    console.error('Error al actualizar el negocio:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};


module.exports = {
  getMiNegocio,
  updateMiNegocio,
};