const pool = require('./config/database');
pool.query('SELECT NOW() AS agora, DATABASE() AS banco')
  .then(([linhas]) => { console.log('Conectou!', linhas[0]); process.exit(0); })
  .catch((e) => { console.error('Falhou:', e.code, '-', e.message); process.exit(1); });
