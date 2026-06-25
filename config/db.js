const mysql = require('mysql2');
require('dotenv').config();

// Sanitize an env var value: if Railway mistakenly stored it as a raw
// "Value: <actual>" string (happens when a variable is set to a literal
// instead of a service reference), strip the prefix and warn loudly.
function sanitizeEnvVar(name, value) {
  if (typeof value === 'string' && value.startsWith('Value: ')) {
    const actual = value.slice('Value: '.length);
    console.warn(
      `[db] WARNING: ${name} contained a "Value: " prefix ("${value}"). ` +
      `Using "${actual}" instead. Fix this by setting ${name} to ` +
      `the correct Railway service reference (e.g. \${{MySQL.MYSQLUSER}}).`
    );
    return actual;
  }
  return value;
}

const dbHost     = sanitizeEnvVar('DB_HOST',     process.env.DB_HOST     || 'localhost');
const dbUser     = sanitizeEnvVar('DB_USER',     process.env.DB_USER     || 'root');
const dbPassword = sanitizeEnvVar('DB_PASSWORD', process.env.DB_PASSWORD || '');
const dbName     = sanitizeEnvVar('DB_NAME',     process.env.DB_NAME     || 'pengaduan_kos');

// Membuat connection pool agar koneksi ke database lebih efisien
const pool = mysql.createPool({
  host: dbHost,
  user: dbUser,
  password: dbPassword,
  database: dbName,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Gunakan versi promise agar bisa pakai async/await
const db = pool.promise();

module.exports = db;
