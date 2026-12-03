const Aluno = require('../models/Aluno');
const Ocorrencia = require('../models/Ocorrencia');
const Vacina = require('../models/Vacina');
const validar = require('../utils/validar');

const CAMPOS = ['nome', 'matricula', 'data_nascimento', 'turma', 'tipo_sanguineo', 'alergias',
  'condicoes_cronicas', 'medicamentos', 'contato_emergencia', 'telefone_emergencia'];
const limpar = (body) => Object.fromEntries(CAMPOS.map((c) => [c, (body[c] || '').trim()]));
const naoEncontrado = (res) =>
  res.status(404).render('erro', { titulo: 'Não encontrado', mensagem: 'Esse aluno não existe ou foi removido.' });

exports.listar = async (req, res, next) => {
  try {
    const busca = (req.query.busca || '').trim();
    res.render('admin/alunos/index', { titulo: 'Alunos', alunos: await Aluno.listar(busca), busca });
  } catch (e) { next(e); }
};

exports.formNovo = (req, res) =>
  res.render('admin/alunos/form', { titulo: 'Novo aluno', aluno: {}, erros: [], acao: '/admin/alunos' });

exports.criar = async (req, res, next) => {
  try {
    const dados = limpar(req.body);
    const erros = validar.aluno(dados);
    if (!erros.length && (await Aluno.matriculaExiste(dados.matricula))) erros.push('Já existe um aluno com essa matrícula.');
    if (erros.length) {
      return res.status(400).render('admin/alunos/form', { titulo: 'Novo aluno', aluno: dados, erros, acao: '/admin/alunos' });
    }
    const id = await Aluno.criar(dados);
    req.session.flash = { tipo: 'ok', texto: 'Aluno cadastrado com sucesso.' };
    res.redirect(`/admin/alunos/${id}`);
  } catch (e) { next(e); }
};

exports.detalhe = async (req, res, next) => {
  try {
    const aluno = await Aluno.buscar(req.params.id);
    if (!aluno) return naoEncontrado(res);
    const [ocorrencias, vacinas] = await Promise.all([
      Ocorrencia.listarPorAluno(aluno.id), Vacina.listarPorAluno(aluno.id)
    ]);
    res.render('admin/alunos/show', { titulo: aluno.nome, aluno, ocorrencias, vacinas });
  } catch (e) { next(e); }
};

exports.formEditar = async (req, res, next) => {
  try {
    const aluno = await Aluno.buscar(req.params.id);
    if (!aluno) return naoEncontrado(res);
    res.render('admin/alunos/form', { titulo: 'Editar aluno', aluno, erros: [], acao: `/admin/alunos/${aluno.id}/editar` });
  } catch (e) { next(e); }
};

exports.atualizar = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!(await Aluno.buscar(id))) return naoEncontrado(res);
    const dados = limpar(req.body);
    const erros = validar.aluno(dados);
    if (!erros.length && (await Aluno.matriculaExiste(dados.matricula, id))) erros.push('Já existe outro aluno com essa matrícula.');
    if (erros.length) {
      return res.status(400).render('admin/alunos/form', {
        titulo: 'Editar aluno', aluno: { ...dados, id }, erros, acao: `/admin/alunos/${id}/editar`
      });
    }
    await Aluno.atualizar(id, dados);
    req.session.flash = { tipo: 'ok', texto: 'Dados do aluno atualizados.' };
    res.redirect(`/admin/alunos/${id}`);
  } catch (e) { next(e); }
};

exports.excluir = async (req, res, next) => {
  try {
    await Aluno.excluir(req.params.id);
    req.session.flash = { tipo: 'ok', texto: 'Aluno excluído, junto com suas ocorrências e vacinas.' };
    res.redirect('/admin/alunos');
  } catch (e) { next(e); }
};
