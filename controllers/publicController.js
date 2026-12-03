const Dica = require('../models/Dica');

exports.home = async (req, res, next) => {
  try {
    res.render('public/home', { titulo: 'Início', dicas: await Dica.recentes(3) });
  } catch (e) { next(e); }
};

exports.dicas = async (req, res, next) => {
  try {
    const categoria = req.query.categoria || '';
    res.render('public/dicas', {
      titulo: 'Dicas de saúde',
      dicas: await Dica.listar(categoria),
      categorias: await Dica.categorias(),
      categoriaAtual: categoria
    });
  } catch (e) { next(e); }
};

exports.dica = async (req, res, next) => {
  try {
    const dica = await Dica.buscar(req.params.id);
    if (!dica) return res.status(404).render('erro', { titulo: 'Não encontrado', mensagem: 'Essa dica não existe ou foi removida.' });
    res.render('public/dica', { titulo: dica.titulo, dica });
  } catch (e) { next(e); }
};
