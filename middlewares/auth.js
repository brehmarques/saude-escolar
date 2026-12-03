exports.exigirLogin = (req, res, next) => {
  if (!req.session.usuario) {
    req.session.flash = { tipo: 'aviso', texto: 'Entre na sua conta para acessar essa página.' };
    return res.redirect('/login');
  }
  next();
};

exports.apenasVisitante = (req, res, next) => {
  if (req.session.usuario) return res.redirect('/admin');
  next();
};
