const Dica = require('../models/Dica');
const validar = require('../utils/validar');

const limpar = (b) => ({
  titulo: (b.titulo || '').trim(), categoria: (b.categoria || '').trim(), conteudo: (b.conteudo || '').trim()
});

exports.listar = async (req, res, next) => {
  try {
    res.render('admin/dicas/index', { titulo: 'Dicas publicadas', dicas: await Dica.listar() });
  } catch (e) { next(e); }
};

exports.formNovo = (req, res) =>
  res.render('admin/dicas/form', { titulo: 'Nova dica', dica: {}, erros: [], acao: '/admin/dicas' });

exports.criar = async (req, res, next) => {
  try {
    const dados = limpar(req.body);
    const erros = validar.dica(dados);
    if (erros.length) {
      return res.status(400).render('admin/dicas/form', { titulo: 'Nova dica', dica: dados, erros, acao: '/admin/dicas' });
    }
    await Dica.criar(dados, req.session.usuario.id);
    req.session.flash = { tipo: 'ok', texto: 'Dica publicada no site.' };
    res.redirect('/admin/dicas');
  } catch (e) { next(e); }
};

exports.formEditar = async (req, res, next) => {
  try {
    const dica = await Dica.buscar(req.params.id);
    if (!dica) return res.status(404).render('erro', { titulo: 'Não encontrado', mensagem: 'Dica não encontrada.' });
    res.render('admin/dicas/form', { titulo: 'Editar dica', dica, erros: [], acao: `/admin/dicas/${dica.id}/editar` });
  } catch (e) { next(e); }
};

exports.atualizar = async (req, res, next) => {
  try {
    const id = req.params.id;
    const dados = limpar(req.body);
    const erros = validar.dica(dados);
    if (erros.length) {
      return res.status(400).render('admin/dicas/form', {
        titulo: 'Editar dica', dica: { ...dados, id }, erros, acao: `/admin/dicas/${id}/editar`
      });
    }
    await Dica.atualizar(id, dados);
    req.session.flash = { tipo: 'ok', texto: 'Dica atualizada.' };
    res.redirect('/admin/dicas');
  } catch (e) { next(e); }
};

exports.excluir = async (req, res, next) => {
  try {
    await Dica.excluir(req.params.id);
    req.session.flash = { tipo: 'ok', texto: 'Dica excluída.' };
    res.redirect('/admin/dicas');
  } catch (e) { next(e); }
};
