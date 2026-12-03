require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');

if (!process.env.SESSION_SECRET) {
  console.error('Defina SESSION_SECRET nas variáveis de ambiente (.env ou painel do Render).');
  process.exit(1);
}

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1); // necessário atrás do proxy do Render (cookie seguro)

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: 'auto', maxAge: 1000 * 60 * 60 * 4 }
}));

app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  res.locals.caminho = req.path;
  res.locals.fmtData = (s) => (s ? String(s).slice(0, 10).split('-').reverse().join('/') : '');
  res.locals.fmtDataHora = (s) => (s ? res.locals.fmtData(s) + ' ' + String(s).slice(11, 16) : '');
  res.locals.paraInputDataHora = (s) => (s ? String(s).slice(0, 16).replace(' ', 'T') : '');
  next();
});

app.use('/', require('./routes/publicRoutes'));
app.use('/', require('./routes/authRoutes'));
app.use('/admin', require('./routes/adminRoutes'));

// 404
app.use((req, res) => {
  res.status(404).render('erro', { titulo: 'Página não encontrada', mensagem: 'O endereço que você abriu não existe.' });
});

// Erros inesperados: mensagem amigável para o usuário, detalhe só no log do servidor
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('erro', {
    titulo: 'Algo deu errado',
    mensagem: 'Não foi possível concluir a operação. Tente novamente em instantes.'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
