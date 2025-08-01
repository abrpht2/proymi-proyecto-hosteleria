// src/db/migration.js

// Cargamos las variables de entorno
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });

const db = require('./index');

const createTables = async () => {
  const client = await db.pool.connect(); // Obtenemos un cliente del pool
  try {
    const res = await client.query('SELECT current_database()');
    console.log(`PRUEBA: Conectado a la base de datos: ${res.rows[0].current_database}`);
    console.log('Borrando tablas antiguas si existen...');
    await client.query(`
      DROP TABLE IF EXISTS relacion_plato_alergeno, alergenos, platos, categorias, negocios, usuarios CASCADE;
    `);
    console.log('Tablas antiguas borradas.');

    console.log('Creando tabla de usuarios...');
    await client.query(`
      CREATE TABLE usuarios (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        fecha_creacion TIMESTAMPTZ DEFAULT NOW()
      );
    `);

    console.log('Creando tabla de negocios...');
    await client.query(`
      CREATE TABLE negocios (
        id SERIAL PRIMARY KEY,
        id_usuario INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
        nombre_negocio VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        telefono_whatsapp VARCHAR(20) NOT NULL,
        numero_bizum VARCHAR(20),
        direccion VARCHAR(255),
        intervalo_reserva_minutos INTEGER DEFAULT 30,
        dias_antelacion_reserva INTEGER DEFAULT 7,
        activo BOOLEAN DEFAULT TRUE
      );
    `);
    
    console.log('Creando tabla de categorías...');
    await client.query(`
      CREATE TABLE categorias (
        id SERIAL PRIMARY KEY,
        id_negocio INTEGER REFERENCES negocios(id) ON DELETE CASCADE,
        nombre_categoria VARCHAR(100) NOT NULL,
        orden INTEGER DEFAULT 0
      );
    `);
    
    console.log('Creando tabla de platos...');
    await client.query(`
      CREATE TABLE platos (
        id SERIAL PRIMARY KEY,
        id_negocio INTEGER REFERENCES negocios(id) ON DELETE CASCADE,
        id_categoria INTEGER REFERENCES categorias(id) ON DELETE SET NULL,
        nombre_plato VARCHAR(255) NOT NULL,
        descripcion TEXT,
        precio DECIMAL(10, 2) NOT NULL,
        es_del_menu BOOLEAN DEFAULT FALSE,
        disponible BOOLEAN DEFAULT TRUE
      );
    `);

    console.log('Creando tabla de alérgenos...');
    await client.query(`
      CREATE TABLE alergenos (
        id SERIAL PRIMARY KEY,
        nombre_alergeno VARCHAR(100) UNIQUE NOT NULL,
        icono_url VARCHAR(255)
      );
    `);

    console.log('Creando tabla de relación plato-alérgeno...');
    await client.query(`
      CREATE TABLE relacion_plato_alergeno (
        id_plato INTEGER REFERENCES platos(id) ON DELETE CASCADE,
        id_alergeno INTEGER REFERENCES alergenos(id) ON DELETE CASCADE,
        PRIMARY KEY (id_plato, id_alergeno)
      );
    `);

    console.log('✅ ¡Migración completada exitosamente! Todas las tablas han sido creadas.');

  } catch (err) {
    console.error('❌ Error durante la migración:', err);
  } finally {
    console.log('Liberando cliente de la base de datos...');
    client.release(); // Liberamos el cliente de vuelta al pool
    db.pool.end(); // Ahora sí, cerramos el pool de forma segura
    console.log('Pool de conexiones cerrado.');
  }
};

// Ejecutamos la función
createTables();