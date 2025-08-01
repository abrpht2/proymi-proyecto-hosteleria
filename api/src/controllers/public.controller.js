// api/src/controllers/public.controller.js
const db = require('../db');

const getMenuBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    // Primero, obtenemos la información básica del negocio
    const negocioQuery = 'SELECT * FROM negocios WHERE slug = $1 AND activo = TRUE;';
    const negocioResult = await db.query(negocioQuery, [slug]);

    if (negocioResult.rows.length === 0) {
      return res.status(404).json({ error: 'Menú no encontrado.' });
    }
    const negocio = negocioResult.rows[0];

    // Segundo, buscamos si hay un Menú del Día definido para la fecha actual
    const menuDelDiaQuery = `
      SELECT 
        m.id, m.precio,
        (SELECT json_agg(p.*) FROM platos_del_menu pdm JOIN platos p ON p.id = pdm.id_plato WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'primero') as primeros,
        (SELECT json_agg(p.*) FROM platos_del_menu pdm JOIN platos p ON p.id = pdm.id_plato WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'segundo') as segundos,
        (SELECT json_agg(p.*) FROM platos_del_menu pdm JOIN platos p ON p.id = pdm.id_plato WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'postre') as postres,
        (SELECT json_agg(p.*) FROM platos_del_menu pdm JOIN platos p ON p.id = pdm.id_plato WHERE pdm.id_menu = m.id AND pdm.tipo_plato = 'bebida') as bebidas
      FROM menus m 
      WHERE m.id_negocio = $1 AND m.fecha = CURRENT_DATE;
    `;
    const menuDelDiaResult = await db.query(menuDelDiaQuery, [negocio.id]);

    // Tercero, obtenemos el resto de la carta (consulta corregida)
    const cartaQuery = `
      SELECT 
        c.id, c.nombre_categoria,
        (
          SELECT COALESCE(json_agg(
            json_build_object(
              'id', p.id,
              'nombre_plato', p.nombre_plato,
              'descripcion', p.descripcion,
              'precio', p.precio,
              'imagen_url', p.imagen_url
            ) ORDER BY p.nombre_plato ASC
          ), '[]'::json)
          FROM platos p
          WHERE p.id_categoria = c.id AND p.disponible = TRUE
        ) as platos
      FROM categorias c
      WHERE c.id_negocio = $1 
        -- Nos aseguramos de que solo seleccionamos categorías que tienen platos disponibles
        AND EXISTS (SELECT 1 FROM platos p WHERE p.id_categoria = c.id AND p.disponible = TRUE)
      ORDER BY c.orden ASC;
    `;
    const cartaResult = await db.query(cartaQuery, [negocio.id]);
    
    // Ensamblamos y enviamos la respuesta
    const respuestaFinal = {
      ...negocio,
      menu_del_dia: menuDelDiaResult.rows[0] || null,
      carta: cartaResult.rows
    };

    res.status(200).json(respuestaFinal);

  } catch (error) {
    console.error('[CONTROLADOR PÚBLICO] Error:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

module.exports = {
  getMenuBySlug,
};