const db = require('../config/database');

module.exports = {
  async listar(categoria = '') {
    if (categoria) {
      const [rows] = await db.query(
        'SELECT * FROM dicas_saude WHERE categoria = ? ORDER BY publicado_em DESC', [categoria]
      );
      return rows;
    }
    const [rows] = await db.query('SELECT * FROM dicas_saude ORDER BY publicado_em DESC');
    return rows;
  },
  async categorias() {
    const [rows] = await db.query('SELECT DISTINCT categoria FROM dicas_saude ORDER BY categoria');
    return rows.map((r) => r.categoria);
  },
  async buscar(id) {
    const [rows] = await db.query('SELECT * FROM dicas_saude WHERE id = ?', [id]);
    return rows[0];
  },
  async recentes(limite = 3) {
    const [rows] = await db.query('SELECT * FROM dicas_saude ORDER BY publicado_em DESC LIMIT ?', [limite]);
    return rows;
  },
  async criar(d, usuarioId) {
    await db.query(
      'INSERT INTO dicas_saude (titulo, categoria, conteudo, usuario_id) VALUES (?, ?, ?, ?)',
      [d.titulo, d.categoria, d.conteudo, usuarioId]
    );
  },
  async atualizar(id, d) {
    await db.query(
      'UPDATE dicas_saude SET titulo = ?, categoria = ?, conteudo = ? WHERE id = ?',
      [d.titulo, d.categoria, d.conteudo, id]
    );
  },
  async excluir(id) {
    await db.query('DELETE FROM dicas_saude WHERE id = ?', [id]);
  }
};
