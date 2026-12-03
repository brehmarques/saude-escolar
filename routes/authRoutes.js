const router = require('express').Router();
const c = require('../controllers/authController');
const { apenasVisitante } = require('../middlewares/auth');

router.get('/login', apenasVisitante, c.formLogin);
router.post('/login', apenasVisitante, c.login);
router.get('/cadastro', apenasVisitante, c.formCadastro);
router.post('/cadastro', apenasVisitante, c.cadastro);
router.post('/logout', c.logout);

module.exports = router;
