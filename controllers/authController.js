const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');
const validar = require('../utils/validar');

exports.formLogin = (req, res) => res.render('auth/login', { titulo: 'Entrar', erros: [], dados: {} });

exports.login = async (req, res, next) => {
  try {
    const { email = '', senha = '' } = req.body;
    const usuario = await Usuario.buscarPorEmail(email.trim().toLowerCase());
    // mesma mensagem para e-mail ou senha errados (não revela qual deles falhou)
    if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
      return res.status(401).render('auth/login', {
        titulo: 'Entrar', erros: ['E-mail ou senha incorretos.'], dados: { email }
      });
    }
    req.session.usuario = { id: usuario.id, nome: usuario.nome };
    req.session.flash = { tipo: 'ok', texto: `Bem-vindo(a), ${usuario.nome}!` };
    res.redirect('/admin');
  } catch (e) { next(e); }
};

exports.formCadastro = (req, res) => res.render('auth/cadastro', { titulo: 'Criar conta', erros: [], dados: {} });

exports.cadastro = async (req, res, next) => {
  try {
    const dados = {
      nome: (req.body.nome || '').trim(),
      email: (req.body.email || '').trim().toLowerCase(),
      senha: req.body.senha || '',
      confirmar_senha: req.body.confirmar_senha || ''
    };
    const erros = validar.cadastro(dados);
    if (!erros.length && (await Usuario.buscarPorEmail(dados.email))) erros.push('Já existe uma conta com esse e-mail.');
    if (erros.length) {
      return res.status(400).render('auth/cadastro', { titulo: 'Criar conta', erros, dados });
    }
    const senha_hash = await bcrypt.hash(dados.senha, 10);
    await Usuario.criar({ nome: dados.nome, email: dados.email, senha_hash });
    req.session.flash = { tipo: 'ok', texto: 'Conta criada! Agora é só entrar.' };
    res.redirect('/login');
  } catch (e) { next(e); }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/'));
};
