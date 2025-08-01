// src/db/index.js

// Importamos el constructor "Pool" desde la librería pg
const { Pool } = require('pg');

// Creamos una nueva instancia de Pool.
// El constructor de Pool leerá automáticamente las variables de entorno
// (PGUSER, PGHOST, PGDATABASE, PGPASSWORD, PGPORT)
// que nosotros hemos definido en nuestro archivo .env con un prefijo "DB_".
// Para que las lea correctamente, las mapeamos aquí.
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Exportamos un objeto con un método query.
// De esta forma, cualquier parte de nuestra aplicación que necesite
// hacer una consulta a la base de datos, simplemente llamará a este método.
module.exports = {
  query: (text, params) => pool.query(text, params),
   pool: pool
};