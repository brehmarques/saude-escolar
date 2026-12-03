const vazio = (v) => !v || !String(v).trim();
const dataFutura = (v) => new Date(v) > new Date();

exports.aluno = (d) => {
  const erros = [];
  if (vazio(d.nome) || d.nome.trim().length < 3) erros.push('Informe o nome completo do aluno (mínimo 3 letras).');
  if (vazio(d.matricula)) erros.push('Informe a matrícula.');
  if (vazio(d.data_nascimento)) erros.push('Informe a data de nascimento.');
  else if (dataFutura(d.data_nascimento)) erros.push('A data de nascimento não pode ser no futuro.');
  if (d.tipo_sanguineo && !['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].includes(d.tipo_sanguineo))
    erros.push('Tipo sanguíneo inválido.');
  if (d.telefone_emergencia && !/^[0-9()\-\s+]{8,20}$/.test(d.telefone_emergencia))
    erros.push('Telefone de emergência inválido. Use apenas números, espaços, parênteses e hífen.');
  return erros;
};

exports.ocorrencia = (d) => {
  const erros = [];
  if (vazio(d.aluno_id)) erros.push('Escolha o aluno.');
  if (vazio(d.data_hora)) erros.push('Informe a data e a hora do atendimento.');
  if (vazio(d.descricao) || d.descricao.trim().length < 5) erros.push('Descreva o que aconteceu (mínimo 5 letras).');
  return erros;
};

exports.vacina = (d) => {
  const erros = [];
  if (vazio(d.aluno_id)) erros.push('Escolha o aluno.');
  if (vazio(d.nome_vacina)) erros.push('Informe o nome da vacina.');
  if (vazio(d.data_aplicacao)) erros.push('Informe a data de aplicação.');
  else if (dataFutura(d.data_aplicacao)) erros.push('A data de aplicação não pode ser no futuro.');
  return erros;
};

exports.dica = (d) => {
  const erros = [];
  if (vazio(d.titulo)) erros.push('Informe o título.');
  if (vazio(d.categoria)) erros.push('Informe a categoria.');
  if (vazio(d.conteudo) || d.conteudo.trim().length < 20) erros.push('Escreva o conteúdo (mínimo 20 letras).');
  return erros;
};

exports.cadastro = (d) => {
  const erros = [];
  if (vazio(d.nome)) erros.push('Informe seu nome.');
  if (vazio(d.email) || !/^\S+@\S+\.\S+$/.test(d.email)) erros.push('Informe um e-mail válido.');
  if (vazio(d.senha) || d.senha.length < 6) erros.push('A senha precisa ter pelo menos 6 caracteres.');
  if (d.senha !== d.confirmar_senha) erros.push('A confirmação não é igual à senha.');
  return erros;
};
