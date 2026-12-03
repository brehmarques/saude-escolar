

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  matricula VARCHAR(30) NOT NULL UNIQUE,
  data_nascimento DATE NOT NULL,
  turma VARCHAR(40),
  -- ficha de saúde
  tipo_sanguineo VARCHAR(3),
  alergias TEXT,
  condicoes_cronicas TEXT,
  medicamentos TEXT,
  contato_emergencia VARCHAR(120),
  telefone_emergencia VARCHAR(20),
  criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ocorrencias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  aluno_id INT NOT NULL,
  usuario_id INT NULL,
  data_hora DATETIME NOT NULL,
  descricao TEXT NOT NULL,
  encaminhamento VARCHAR(200),
  FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS vacinas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  aluno_id INT NOT NULL,
  nome_vacina VARCHAR(100) NOT NULL,
  dose VARCHAR(30),
  data_aplicacao DATE NOT NULL,
  FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS dicas_saude (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(160) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  conteudo TEXT NOT NULL,
  usuario_id INT NULL,
  publicado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

-- Conteúdo inicial da área pública
INSERT INTO dicas_saude (titulo, categoria, conteudo) VALUES
('Lavar as mãos do jeito certo', 'Higiene',
 'Lave as mãos com água e sabão por pelo menos 20 segundos, antes de comer e depois de usar o banheiro. Esfregue palmas, costas das mãos, entre os dedos e as unhas.'),
('Beber água ao longo do dia', 'Alimentação',
 'Leve uma garrafinha para a escola e beba água nos intervalos. A hidratação ajuda na concentração e no bem-estar durante as aulas.'),
('Vacinação em dia', 'Vacinação',
 'Confira a caderneta de vacinação do aluno todo ano. Em caso de dúvida, procure a unidade básica de saúde mais próxima.'),
('Sono e aprendizado', 'Bem-estar',
 'Crianças e adolescentes precisam dormir bem para aprender melhor. Evite telas na hora de dormir e mantenha horários regulares.'),
('Cuidando da saúde bucal', 'Higiene',
 'Escove os dentes após as refeições e use fio dental uma vez ao dia. Visite o dentista pelo menos uma vez ao ano.');
