const router = require('express').Router();
const { exigirLogin } = require('../middlewares/auth');
const dashboard = require('../controllers/dashboardController');
const aluno = require('../controllers/alunoController');
const ocorrencia = require('../controllers/ocorrenciaController');
const vacina = require('../controllers/vacinaController');
const dica = require('../controllers/dicaController');

router.use(exigirLogin);

router.get('/', dashboard.painel);

function crud(prefixo, ctrl) {
  router.get(`/${prefixo}`, ctrl.listar);
  router.get(`/${prefixo}/novo`, ctrl.formNovo);
  router.post(`/${prefixo}`, ctrl.criar);
  router.get(`/${prefixo}/:id/editar`, ctrl.formEditar);
  router.post(`/${prefixo}/:id/editar`, ctrl.atualizar);
  router.post(`/${prefixo}/:id/excluir`, ctrl.excluir);
}

crud('alunos', aluno);
router.get('/alunos/:id', aluno.detalhe);
crud('ocorrencias', ocorrencia);
crud('vacinas', vacina);
crud('dicas', dica);

module.exports = router;
