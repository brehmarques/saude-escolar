const db = require('../config/database');

module.exports = {
  async listar() {
    const [rows] = await db.query(
      `SELECT o.*, a.nome AS aluno_nome FROM ocorrencias o
       JOIN alunos a ON a.id = o.aluno_id ORDER BY o.data_hora DESC`
    );
    return rows;
  },
  async listarPorAluno(alunoId) {
    const [rows] = await db.query(
      'SELECT * FROM ocorrencias WHERE aluno_id = ? ORDER BY data_hora DESC', [alunoId]
    );
    return rows;
  },
  async buscar(id) {
    const [rows] = await db.query('SELECT * FROM ocorrencias WHERE id = ?', [id]);
    return rows[0];
  },
  async criar(d, usuarioId) {
    await db.query(
      `INSERT INTO ocorrencias (aluno_id, usuario_id, data_hora, descricao, encaminhamento)
       VALUES (?, ?, ?, ?, ?)`,
      [d.aluno_id, usuarioId, d.data_hora, d.descricao, d.encaminhamento || null]
    );
  },
  async atualizar(id, d) {
    await db.query(
      'UPDATE ocorrencias SET aluno_id = ?, data_hora = ?, descricao = ?, encaminhamento = ? WHERE id = ?',
      [d.aluno_id, d.data_hora, d.descricao, d.encaminhamento || null, id]
    );
  },
  async excluir(id) {
    await db.query('DELETE FROM ocorrencias WHERE id = ?', [id]);
  },
  async totalDoMes() {
    const [[r]] = await db.query(
      `SELECT COUNT(*) AS total FROM ocorrencias
       WHERE YEAR(data_hora) = YEAR(CURDATE()) AND MONTH(data_hora) = MONTH(CURDATE())`
    );
    return r.total;
  },
  async recentes(limite = 5) {
    const [rows] = await db.query(
      `SELECT o.*, a.nome AS aluno_nome FROM ocorrencias o
       JOIN alunos a ON a.id = o.aluno_id ORDER BY o.data_hora DESC LIMIT ?`, [limite]
    );
    return rows;
  }
};
