const db = require('../config/database');

module.exports = {
  async listar() {
    const [rows] = await db.query(
      `SELECT v.*, a.nome AS aluno_nome FROM vacinas v
       JOIN alunos a ON a.id = v.aluno_id ORDER BY v.data_aplicacao DESC`
    );
    return rows;
  },
  async listarPorAluno(alunoId) {
    const [rows] = await db.query(
      'SELECT * FROM vacinas WHERE aluno_id = ? ORDER BY data_aplicacao DESC', [alunoId]
    );
    return rows;
  },
  async buscar(id) {
    const [rows] = await db.query('SELECT * FROM vacinas WHERE id = ?', [id]);
    return rows[0];
  },
  async criar(d) {
    await db.query(
      'INSERT INTO vacinas (aluno_id, nome_vacina, dose, data_aplicacao) VALUES (?, ?, ?, ?)',
      [d.aluno_id, d.nome_vacina, d.dose || null, d.data_aplicacao]
    );
  },
  async atualizar(id, d) {
    await db.query(
      'UPDATE vacinas SET aluno_id = ?, nome_vacina = ?, dose = ?, data_aplicacao = ? WHERE id = ?',
      [d.aluno_id, d.nome_vacina, d.dose || null, d.data_aplicacao, id]
    );
  },
  async excluir(id) {
    await db.query('DELETE FROM vacinas WHERE id = ?', [id]);
  },
  async total() {
    const [[r]] = await db.query('SELECT COUNT(*) AS total FROM vacinas');
    return r.total;
  },
  // alunos que ainda não têm nenhuma vacina registrada
  async alunosSemRegistro() {
    const [[r]] = await db.query(
      'SELECT COUNT(*) AS total FROM alunos a WHERE NOT EXISTS (SELECT 1 FROM vacinas v WHERE v.aluno_id = a.id)'
    );
    return r.total;
  }
};
