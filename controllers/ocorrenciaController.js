const Ocorrencia = require('../models/Ocorrencia');
const Aluno = require('../models/Aluno');
const validar = require('../utils/validar');

const limpar = (b) => ({
  aluno_id: b.aluno_id, data_hora: (b.data_hora || '').replace('T', ' '),
  descricao: (b.descricao || '').trim(), encaminhamento: (b.encaminhamento || '').trim()
});
const agora = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16).replace('T', ' ');

exports.listar = async (req, res, next) => {
  try {
    res.render('admin/ocorrencias/index', { titulo: 'Ocorrências', ocorrencias: await Ocorrencia.listar() });
  } catch (e) { next(e); }
};

exports.formNovo = async (req, res, next) => {
  try {
    res.render('admin/ocorrencias/form', {
      titulo: 'Nova ocorrência', alunos: await Aluno.listar(), erros: [], acao: '/admin/ocorrencias',
      ocorrencia: { aluno_id: req.query.aluno_id || '', data_hora: agora() }
    });
  } catch (e) { next(e); }
};

exports.criar = async (req, res, next) => {
  try {
    const dados = limpar(req.body);
    const erros = validar.ocorrencia(dados);
    if (erros.length) {
      return res.status(400).render('admin/ocorrencias/form', {
        titulo: 'Nova ocorrência', alunos: await Aluno.listar(), erros, acao: '/admin/ocorrencias', ocorrencia: dados
      });
    }
    await Ocorrencia.criar(dados, req.session.usuario.id);
    req.session.flash = { tipo: 'ok', texto: 'Ocorrência registrada.' };
    res.redirect('/admin/ocorrencias');
  } catch (e) { next(e); }
};

exports.formEditar = async (req, res, next) => {
  try {
    const ocorrencia = await Ocorrencia.buscar(req.params.id);
    if (!ocorrencia) return res.status(404).render('erro', { titulo: 'Não encontrado', mensagem: 'Ocorrência não encontrada.' });
    res.render('admin/ocorrencias/form', {
      titulo: 'Editar ocorrência', alunos: await Aluno.listar(), erros: [],
      acao: `/admin/ocorrencias/${ocorrencia.id}/editar`, ocorrencia
    });
  } catch (e) { next(e); }
};

exports.atualizar = async (req, res, next) => {
  try {
    const id = req.params.id;
    const dados = limpar(req.body);
    const erros = validar.ocorrencia(dados);
    if (erros.length) {
      return res.status(400).render('admin/ocorrencias/form', {
        titulo: 'Editar ocorrência', alunos: await Aluno.listar(), erros,
        acao: `/admin/ocorrencias/${id}/editar`, ocorrencia: { ...dados, id }
      });
    }
    await Ocorrencia.atualizar(id, dados);
    req.session.flash = { tipo: 'ok', texto: 'Ocorrência atualizada.' };
    res.redirect('/admin/ocorrencias');
  } catch (e) { next(e); }
};

exports.excluir = async (req, res, next) => {
  try {
    await Ocorrencia.excluir(req.params.id);
    req.session.flash = { tipo: 'ok', texto: 'Ocorrência excluída.' };
    res.redirect('/admin/ocorrencias');
  } catch (e) { next(e); }
};
