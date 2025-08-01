const db = require('../db');

const getNegocioId = async (idUsuario) => {
  const result = await db.query('SELECT id FROM negocios WHERE id_usuario = $1', [idUsuario]);
  if (result.rows.length === 0) throw new Error('Negocio no encontrado');
  return result.rows[0].id;
};

// --- FUNCIÓN 1: OBTENER (La que ya tenías, sin cambios) ---
const getMenuDelDiaHoy = async (req, res) => {
  try {
    const negocioId = await getNegocioId(req.user.id);
    const menuDelDiaQuery = `
      SELECT 
        m.id, m.precio,
        (SELECT json_agg(pdm.id_plato) FROM platos_del_menu pdm WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'primero') as primeros_ids,
        (SELECT json_agg(pdm.id_plato) FROM platos_del_menu pdm WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'segundo') as segundos_ids,
        (SELECT json_agg(pdm.id_plato) FROM platos_del_menu pdm WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'postre') as postres_ids,
        (SELECT json_agg(pdm.id_plato) FROM platos_del_menu pdm WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'bebida') as bebidas_ids
      FROM menus m 
      WHERE m.id_negocio = $1 AND m.fecha = CURRENT_DATE;
    `;
    const result = await db.query(menuDelDiaQuery, [negocioId]);
    res.status(200).json(result.rows[0] || null);
  } catch (error) {
    console.error("Error al obtener menú del día:", error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// --- FUNCIÓN 2: CREAR/ACTUALIZAR (La que ya tenías, sin cambios) ---
const setMenuDelDiaHoy = async (req, res) => {
  const { precio, primeros, segundos, postres, bebidas } = req.body;
  if (!precio) return res.status(400).json({ error: 'El precio es obligatorio.' });
  
  const client = await db.pool.connect();
  try {
    const negocioId = await getNegocioId(req.user.id);
    
    await client.query('BEGIN');

    let menuResult = await client.query(
      'SELECT id FROM menus WHERE id_negocio = $1 AND fecha = CURRENT_DATE',
      [negocioId]
    );
    let menuId;
    if (menuResult.rows.length > 0) {
      menuId = menuResult.rows[0].id;
      await client.query('UPDATE menus SET precio = $1 WHERE id = $2', [precio, menuId]);
    } else {
      const newMenuResult = await client.query(
        'INSERT INTO menus (id_negocio, fecha, precio) VALUES ($1, CURRENT_DATE, $2) RETURNING id',
        [negocioId, precio]
      );
      menuId = newMenuResult.rows[0].id;
    }

    await client.query('DELETE FROM platos_del_menu WHERE id_menu = $1', [menuId]);

    const insertPlato = async (platoId, tipo) => {
      if(platoId) {
        await client.query(
          'INSERT INTO platos_del_menu (id_menu, id_plato, tipo_plato) VALUES ($1, $2, $3)',
          [menuId, platoId, tipo]
        );
      }
    };

    for (const platoId of primeros || []) await insertPlato(platoId, 'primero');
    for (const platoId of segundos || []) await insertPlato(platoId, 'segundo');
    for (const platoId of postres || []) await insertPlato(platoId, 'postre');
    for (const platoId of bebidas || []) await insertPlato(platoId, 'bebida');

    await client.query('COMMIT');
    res.status(200).json({ message: 'Menú del día guardado exitosamente.' });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error("Error al guardar menú del día:", error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  } finally {
    client.release();
  }
};

// --- [NUEVA] FUNCIÓN 3: ELIMINAR ---
const deleteMenuDelDiaHoy = async (req, res) => {
  try {
    const negocioId = await getNegocioId(req.user.id);
    const { id: menuId } = req.params;

    // Nos aseguramos de que el menú que se quiere borrar pertenezca al negocio del usuario
    const query = 'DELETE FROM menus WHERE id = $1 AND id_negocio = $2';
    const result = await db.query(query, [menuId, negocioId]);
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Menú del día no encontrado o no pertenece a su negocio.' });
    }
    res.status(200).json({ message: 'Menú del día eliminado exitosamente.' });
  } catch (error) {
    console.error("Error al eliminar menú del día:", error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// Exportamos las tres funciones
module.exports = {
  getMenuDelDiaHoy,
  setMenuDelDiaHoy,
  deleteMenuDelDiaHoy,
};