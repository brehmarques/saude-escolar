const db = require('../config/database');

module.exports = {
  async buscarPorEmail(email) {
    const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    return rows[0];
  },
  async criar({ nome, email, senha_hash }) {
    const [r] = await db.query(
      'INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)',
      [nome, email, senha_hash]
    );
    return r.insertId;
  }
};
