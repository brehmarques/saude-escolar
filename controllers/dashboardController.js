const Aluno = require('../models/Aluno');
const Ocorrencia = require('../models/Ocorrencia');
const Vacina = require('../models/Vacina');

exports.painel = async (req, res, next) => {
  try {
    const [alunos, ocorrenciasMes, vacinas, semVacina, recentes] = await Promise.all([
      Aluno.resumo(), Ocorrencia.totalDoMes(), Vacina.total(), Vacina.alunosSemRegistro(), Ocorrencia.recentes(5)
    ]);
    res.render('admin/dashboard', { titulo: 'Painel', alunos, ocorrenciasMes, vacinas, semVacina, recentes });
  } catch (e) { next(e); }
};
