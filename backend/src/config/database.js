/**
 * database.js - Configuración de la conexión a MySQL
 * Usa variables de entorno (archivo .env) para host, usuario, contraseña y nombre de la base.
 */

const mysql = require('mysql2');
require('dotenv').config();

// Crear la conexión con los datos del .env (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Intentar conectar; si hay error, se muestra en consola
connection.connect((error) => {
    if (error) {
        console.error('Error conectando a la base de datos:', error);
        return;
    }
    console.log('✅ Conectado a la base de datos MySQL');
});

// Usar la versión que devuelve promesas (para poder usar async/await en lugar de callbacks)
const db = connection.promise();

module.exports = db;

