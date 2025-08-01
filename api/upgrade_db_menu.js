// api/upgrade_db_menu.js

// 1. Importar los módulos necesarios
const path = require('path');
const dotenv = require('dotenv');
const { Pool } = require('pg');

// 2. Cargar el archivo .env de forma explícita y robusta
const envPath = path.resolve(__dirname, './.env');
const result = dotenv.config({ path: envPath });

if (result.error) {
  console.error('❌ Error crítico: No se pudo cargar el archivo .env.');
  throw result.error;
}
console.log('✅ Archivo .env cargado correctamente.');

// 3. Verificación explícita de las variables
const dbConfig = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
};

if (!dbConfig.password) {
  console.error('❌ Error crítico: Falta DB_PASSWORD en tu archivo .env.');
  process.exit(1);
}
console.log(`Conectando a la base de datos "${dbConfig.database}"...`);

// 4. Crear la instancia del Pool
const pool = new Pool(dbConfig);

// 5. Definir las consultas de actualización
const upgradeQueries = `
  CREATE TABLE IF NOT EXISTS menus (
    id SERIAL PRIMARY KEY,
    id_negocio INTEGER NOT NULL REFERENCES negocios(id) ON DELETE CASCADE,
    fecha DATE NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    UNIQUE(id_negocio, fecha)
  );

  CREATE TABLE IF NOT EXISTS platos_del_menu (
    id SERIAL PRIMARY KEY,
    id_menu INTEGER NOT NULL REFERENCES menus(id) ON DELETE CASCADE,
    id_plato INTEGER NOT NULL REFERENCES platos(id) ON DELETE CASCADE,
    tipo_plato VARCHAR(50) NOT NULL
  );

  ALTER TABLE platos DROP COLUMN IF EXISTS es_del_menu;

  CREATE INDEX IF NOT EXISTS idx_platos_del_menu_id_menu ON platos_del_menu(id_menu);
`;

// 6. Ejecutar las consultas
pool.query(upgradeQueries)
  .then(() => {
    console.log('✅ Base de datos actualizada exitosamente con las tablas para el Menú del Día.');
  })
  .catch(err => {
    console.error('❌ Error al actualizar la base de datos:', err.stack);
  })
  .finally(() => {
    pool.end();
    console.log('Conexión a la base de datos cerrada.');
  });