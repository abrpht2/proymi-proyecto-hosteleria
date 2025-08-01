// 1. Importar los módulos necesarios
const path = require('path');
const dotenv = require('dotenv');
const { Pool } = require('pg');

// 2. Cargar el archivo .env de forma explícita y robusta
const envPath = path.resolve(__dirname, './.env');
const result = dotenv.config({ path: envPath });

// Si dotenv no pudo cargar el archivo, lo indicamos
if (result.error) {
  console.error('❌ Error crítico: No se pudo cargar el archivo .env. Asegúrate de que existe en la raíz de la carpeta "api".');
  throw result.error;
}

console.log('✅ Archivo .env cargado correctamente.');

// 3. Verificación explícita de las variables de la base de datos
const dbConfig = {
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
};

// Si alguna variable crucial falta, detenemos el script con un mensaje claro.
if (!dbConfig.user || !dbConfig.host || !dbConfig.database || !dbConfig.password) {
  console.error('❌ Error crítico: Faltan una o más variables de base de datos en tu archivo .env.');
  console.error('Asegúrate de tener definidos: DB_USER, DB_HOST, DB_DATABASE, DB_PASSWORD, DB_PORT.');
  process.exit(1); // Detiene la ejecución
}

console.log(`Conectando a la base de datos "${dbConfig.database}" en "${dbConfig.host}"...`);

// 4. Crear la instancia del Pool con la configuración verificada
const pool = new Pool(dbConfig);

// 5. Definir la consulta
const alterQuery = `
  ALTER TABLE platos
  ADD COLUMN IF NOT EXISTS imagen_url VARCHAR(255);
`;

// 6. Ejecutar la consulta
pool.query(alterQuery)
  .then(() => {
    console.log('✅ Columna "imagen_url" añadida a la tabla "platos" o ya existente.');
  })
  .catch(err => {
    console.error('❌ Error al alterar la tabla:', err.stack);
  })
  .finally(() => {
    pool.end();
    console.log('Conexión a la base de datos cerrada.');
  });