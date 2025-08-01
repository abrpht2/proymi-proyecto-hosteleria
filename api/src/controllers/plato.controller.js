// api/src/controllers/plato.controller.js
const db = require('../db');

const getNegocioId = async (idUsuario) => {
  const negocioIdQuery = 'SELECT id FROM negocios WHERE id_usuario = $1';
  const negocioIdResult = await db.query(negocioIdQuery, [idUsuario]);
  if (negocioIdResult.rows.length === 0) {
    throw new Error('Negocio no encontrado para este usuario.');
  }
  return negocioIdResult.rows[0].id;
};

// --- CREAR UN PLATO ---
const createPlato = async (req, res) => {
  try {
    const negocioId = await getNegocioId(req.user.id);
    // --- [ACTUALIZADO] Añadimos imagen_url ---
    const { nombre_plato, descripcion, precio, id_categoria, imagen_url } = req.body;

    if (!nombre_plato || !precio || !id_categoria) {
      return res.status(400).json({ error: 'Nombre del plato, precio y categoría son obligatorios.' });
    }

    const query = `
      INSERT INTO platos (id_negocio, id_categoria, nombre_plato, descripcion, precio, imagen_url)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;
    // --- [ACTUALIZADO] Añadimos imagen_url a los valores ---
    const values = [negocioId, id_categoria, nombre_plato, descripcion, precio, imagen_url];
    const result = await db.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error al crear plato:', error);
    if (error.code === '23503') {
        return res.status(400).json({ error: 'La categoría especificada no existe.' });
    }
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// --- OBTENER TODOS MIS PLATOS (sin cambios, pero se incluye completo) ---
const getPlatos = async (req, res) => {
  try {
    const negocioId = await getNegocioId(req.user.id);
    const query = 'SELECT * FROM platos WHERE id_negocio = $1 ORDER BY id_categoria, nombre_plato';
    const result = await db.query(query, [negocioId]);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error al obtener platos:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// --- ACTUALIZAR UN PLATO ---
const updatePlato = async (req, res) => {
  try {
    const negocioId = await getNegocioId(req.user.id);
    const { id: platoId } = req.params;
    // --- [ACTUALIZADO] Añadimos imagen_url ---
    const { nombre_plato, descripcion, precio, id_categoria, disponible, imagen_url } = req.body;

    const query = `
      UPDATE platos
      SET 
        nombre_plato = COALESCE($1, nombre_plato),
        descripcion = COALESCE($2, descripcion),
        precio = COALESCE($3, precio),
        id_categoria = COALESCE($4, id_categoria),
        disponible = COALESCE($5, disponible),
        imagen_url = COALESCE($6, imagen_url)
      WHERE id = $7 AND id_negocio = $8
      RETURNING *;
    `;
    // --- [ACTUALIZADO] Añadimos imagen_url a los valores ---
    const values = [nombre_plato, descripcion, precio, id_categoria, disponible, imagen_url, platoId, negocioId];
    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Plato no encontrado o no pertenece a este negocio.' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error al actualizar plato:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// --- ELIMINAR UN PLATO (sin cambios, pero se incluye completo) ---
const deletePlato = async (req, res) => {
  try {
    const negocioId = await getNegocioId(req.user.id);
    const { id: platoId } = req.params;
    const query = 'DELETE FROM platos WHERE id = $1 AND id_negocio = $2';
    const result = await db.query(query, [platoId, negocioId]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Plato no encontrado o no pertenece a este negocio.' });
    }
    res.status(200).json({ message: 'Plato eliminado exitosamente.' });
  } catch (error) {
    console.error('Error al eliminar plato:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

module.exports = {
  createPlato,
  getPlatos,
  updatePlato,
  deletePlato,
};