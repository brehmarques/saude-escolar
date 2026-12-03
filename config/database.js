require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

let ssl;
if (process.env.DB_SSL === 'true') {
  const caPath = path.join(__dirname, 'ca.pem');
  ssl = fs.existsSync(caPath)
    ? { ca: fs.readFileSync(caPath) }
    : { rejectUnauthorized: false };
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl,
  dateStrings: true, 
  waitForConnections: true,
  connectionLimit: 5
});

module.exports = pool;
