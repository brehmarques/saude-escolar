const router = require('express').Router();
const c = require('../controllers/publicController');

router.get('/', c.home);
router.get('/dicas', c.dicas);
router.get('/dicas/:id', c.dica);

module.exports = router;
