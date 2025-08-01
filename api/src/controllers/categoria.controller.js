// src/controllers/categoria.controller.js

const db = require('../db');

// Función para obtener el ID del negocio a partir del ID de usuario (la usaremos mucho)
const getNegocioId = async (idUsuario) => {
  const negocioIdQuery = 'SELECT id FROM negocios WHERE id_usuario = $1';
  const negocioIdResult = await db.query(negocioIdQuery, [idUsuario]);
  if (negocioIdResult.rows.length === 0) {
    throw new Error('Negocio no encontrado para este usuario.');
  }
  return negocioIdResult.rows[0].id;
};

// --- CREAR UNA CATEGORÍA ---
const createCategoria = async (req, res) => {
  try {
    const idUsuario = req.user.id;
    const negocioId = await getNegocioId(idUsuario);
    const { nombre_categoria } = req.body;

    if (!nombre_categoria) {
      return res.status(400).json({ error: 'El nombre de la categoría es obligatorio.' });
    }

    const query = `
      INSERT INTO categorias (id_negocio, nombre_categoria)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const result = await db.query(query, [negocioId, nombre_categoria]);

    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error('Error al crear categoría:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// --- OBTENER TODAS MIS CATEGORÍAS ---
const getCategorias = async (req, res) => {
  try {
    const idUsuario = req.user.id;
    const negocioId = await getNegocioId(idUsuario);

    const query = 'SELECT * FROM categorias WHERE id_negocio = $1 ORDER BY orden, nombre_categoria';
    const result = await db.query(query, [negocioId]);

    res.status(200).json(result.rows);

  } catch (error) {
    console.error('Error al obtener categorías:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// --- ACTUALIZAR UNA CATEGORÍA ---
const updateCategoria = async (req, res) => {
  try {
    const idUsuario = req.user.id;
    const negocioId = await getNegocioId(idUsuario);
    const { id: categoriaId } = req.params; // Obtenemos el ID de la categoría de la URL
    const { nombre_categoria, orden } = req.body;

    const query = `
      UPDATE categorias
      SET nombre_categoria = $1, orden = $2
      WHERE id = $3 AND id_negocio = $4 -- ¡Muy importante! Aseguramos que solo pueda editar sus propias categorías
      RETURNING *;
    `;
    const result = await db.query(query, [nombre_categoria, orden, categoriaId, negocioId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Categoría no encontrada o no pertenece a este negocio.' });
    }

    res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error('Error al actualizar categoría:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// --- ELIMINAR UNA CATEGORÍA ---
const deleteCategoria = async (req, res) => {
  try {
    const idUsuario = req.user.id;
    const negocioId = await getNegocioId(idUsuario);
    const { id: categoriaId } = req.params;

    const query = 'DELETE FROM categorias WHERE id = $1 AND id_negocio = $2';
    const result = await db.query(query, [categoriaId, negocioId]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Categoría no encontrada o no pertenece a este negocio.' });
    }

    res.status(200).json({ message: 'Categoría eliminada exitosamente.' });

  } catch (error) {
    console.error('Error al eliminar categoría:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};


module.exports = {
  createCategoria,
  getCategorias,
  updateCategoria,
  deleteCategoria,
};