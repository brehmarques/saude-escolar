const db = require('../config/database');

const CAMPOS = ['nome', 'matricula', 'data_nascimento', 'turma', 'tipo_sanguineo', 'alergias',
  'condicoes_cronicas', 'medicamentos', 'contato_emergencia', 'telefone_emergencia'];

module.exports = {
  async listar(busca = '') {
    const termo = `%${busca}%`;
    const [rows] = await db.query(
      'SELECT * FROM alunos WHERE nome LIKE ? OR matricula LIKE ? OR turma LIKE ? ORDER BY nome',
      [termo, termo, termo]
    );
    return rows;
  },
  async buscar(id) {
    const [rows] = await db.query('SELECT * FROM alunos WHERE id = ?', [id]);
    return rows[0];
  },
  async criar(d) {
    const [r] = await db.query(
      `INSERT INTO alunos (${CAMPOS.join(', ')}) VALUES (${CAMPOS.map(() => '?').join(', ')})`,
      CAMPOS.map((c) => d[c] || null)
    );
    return r.insertId;
  },
  async atualizar(id, d) {
    await db.query(
      `UPDATE alunos SET ${CAMPOS.map((c) => c + ' = ?').join(', ')} WHERE id = ?`,
      [...CAMPOS.map((c) => d[c] || null), id]
    );
  },
  async excluir(id) {
    await db.query('DELETE FROM alunos WHERE id = ?', [id]);
  },
  async matriculaExiste(matricula, ignorarId = 0) {
    const [rows] = await db.query('SELECT id FROM alunos WHERE matricula = ? AND id <> ?', [matricula, ignorarId]);
    return rows.length > 0;
  },
  async resumo() {
    const [[a]] = await db.query('SELECT COUNT(*) AS total FROM alunos');
    const [[b]] = await db.query(
      "SELECT COUNT(*) AS total FROM alunos WHERE alergias IS NOT NULL AND alergias <> ''"
    );
    const [[c]] = await db.query(
      "SELECT COUNT(*) AS total FROM alunos WHERE condicoes_cronicas IS NOT NULL AND condicoes_cronicas <> ''"
    );
    return { total: a.total, comAlergias: b.total, comCondicoes: c.total };
  }
};
