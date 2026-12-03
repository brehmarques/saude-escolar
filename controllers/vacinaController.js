const Vacina = require('../models/Vacina');
const Aluno = require('../models/Aluno');
const validar = require('../utils/validar');

const limpar = (b) => ({
  aluno_id: b.aluno_id, nome_vacina: (b.nome_vacina || '').trim(),
  dose: (b.dose || '').trim(), data_aplicacao: b.data_aplicacao
});

exports.listar = async (req, res, next) => {
  try {
    res.render('admin/vacinas/index', { titulo: 'Vacinas', vacinas: await Vacina.listar() });
  } catch (e) { next(e); }
};

exports.formNovo = async (req, res, next) => {
  try {
    res.render('admin/vacinas/form', {
      titulo: 'Nova vacina', alunos: await Aluno.listar(), erros: [], acao: '/admin/vacinas',
      vacina: { aluno_id: req.query.aluno_id || '' }
    });
  } catch (e) { next(e); }
};

exports.criar = async (req, res, next) => {
  try {
    const dados = limpar(req.body);
    const erros = validar.vacina(dados);
    if (erros.length) {
      return res.status(400).render('admin/vacinas/form', {
        titulo: 'Nova vacina', alunos: await Aluno.listar(), erros, acao: '/admin/vacinas', vacina: dados
      });
    }
    await Vacina.criar(dados);
    req.session.flash = { tipo: 'ok', texto: 'Vacina registrada.' };
    res.redirect('/admin/vacinas');
  } catch (e) { next(e); }
};

exports.formEditar = async (req, res, next) => {
  try {
    const vacina = await Vacina.buscar(req.params.id);
    if (!vacina) return res.status(404).render('erro', { titulo: 'Não encontrado', mensagem: 'Registro de vacina não encontrado.' });
    res.render('admin/vacinas/form', {
      titulo: 'Editar vacina', alunos: await Aluno.listar(), erros: [], acao: `/admin/vacinas/${vacina.id}/editar`, vacina
    });
  } catch (e) { next(e); }
};

exports.atualizar = async (req, res, next) => {
  try {
    const id = req.params.id;
    const dados = limpar(req.body);
    const erros = validar.vacina(dados);
    if (erros.length) {
      return res.status(400).render('admin/vacinas/form', {
        titulo: 'Editar vacina', alunos: await Aluno.listar(), erros,
        acao: `/admin/vacinas/${id}/editar`, vacina: { ...dados, id }
      });
    }
    await Vacina.atualizar(id, dados);
    req.session.flash = { tipo: 'ok', texto: 'Vacina atualizada.' };
    res.redirect('/admin/vacinas');
  } catch (e) { next(e); }
};

exports.excluir = async (req, res, next) => {
  try {
    await Vacina.excluir(req.params.id);
    req.session.flash = { tipo: 'ok', texto: 'Registro de vacina excluído.' };
    res.redirect('/admin/vacinas');
  } catch (e) { next(e); }
};
