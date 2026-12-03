
# SaúdeEscolar

Projeto de extensão da disciplina de Desenvolvimento Web 2 (2026.2).

A ideia é ajudar a escola a organizar a parte de saúde dos alunos. Hoje esse tipo de informação costuma ficar em papel ou na cabeça de quem atende, então fizemos um sistema onde a equipe cadastra o aluno, anota alergias e condições de saúde, registra os atendimentos que acontecem na escola e guarda as vacinas. O site também tem uma parte aberta com dicas de saúde, que qualquer pessoa pode ler.

- Site no ar: https://saude-escolar.onrender.com/
- Grupo: Brenda Marques Bueno, Tatiane Gonçalves Kiill e Simone Soares Castro Bezerra

## O que usamos

Node.js com Express, páginas em EJS, banco MySQL hospedado no Aiven, e o deploy no Render. Para login usamos bcrypt (senha com hash) e express-session. As configurações secretas ficam num arquivo `.env` lido pelo dotenv.

## O que o sistema faz

Qualquer visitante pode:

- ver a página inicial com as dicas mais recentes (`/`)
- listar as dicas e filtrar por categoria (`/dicas`)
- abrir uma dica inteira (`/dicas/:id`)
- criar conta e entrar (`/cadastro` e `/login`)

Depois do login, a equipe da escola acessa o `/admin`, que tem:

- um painel com alguns números (alunos cadastrados, quantos têm alergia, ocorrências do mês, vacinas)
- cadastro de alunos com ficha de saúde: tipo sanguíneo, alergias, condições crônicas, medicamentos e contato de emergência
- ocorrências, que são os atendimentos feitos na escola
- vacinas de cada aluno
- as dicas que aparecem no site público

Alunos, ocorrências, vacinas e dicas têm cadastro, listagem, edição e exclusão. Na lista de alunos dá para buscar por nome, matrícula ou turma.

## Como o código está organizado

Seguimos o MVC. O caminho de um pedido é: rota, controller, model, banco, e de volta ao controller, que manda os dados para a view.

```
app.js               inicia o servidor, sessão, rotas e tratamento de erro
config/database.js   conexão com o MySQL
models/              consultas SQL de cada tabela
controllers/         lógica de cada tela
routes/              rotas públicas, de login e do admin
middlewares/auth.js  bloqueia o /admin para quem não está logado
utils/validar.js     validação dos formulários
views/               páginas EJS
public/css/          estilos
sql/schema.sql       cria as tabelas e já coloca algumas dicas
```

## Banco de dados

Cinco tabelas: `usuarios`, `alunos`, `ocorrencias`, `vacinas` e `dicas_saude`. A ficha de saúde fica dentro da própria tabela de alunos. Um aluno pode ter várias ocorrências e várias vacinas, e se o aluno for excluído os registros dele somem junto (`ON DELETE CASCADE`). Se um usuário for excluído, as ocorrências e dicas que ele criou continuam, só ficam sem autor.

## Segurança

- As senhas são guardadas com bcrypt, nunca em texto puro.
- Todas as rotas de `/admin` passam por um middleware que exige login.
- Senha do banco e segredo da sessão ficam no `.env`, que não vai para o GitHub.
- As consultas usam `?` em vez de montar o SQL com texto, para evitar SQL injection. O EJS escapa o HTML dos campos.
- Os dados de saúde só aparecem depois do login. Nos testes usamos só dados inventados, por causa da LGPD.

Uma limitação que a gente conhece: o cadastro de usuário é aberto, qualquer pessoa consegue criar uma conta e entrar no admin. Para uso real seria preciso um código de convite ou aprovação de quem administra.

## Como rodar no computador

Precisa do Node.js 18 ou mais novo e de um banco MySQL (pode ser local ou na nuvem).

1. Rode `npm install` dentro da pasta do projeto.
2. Copie o `.env.example` para `.env` e preencha com os dados do seu banco. Para MySQL local use `DB_SSL=false`; para banco na nuvem use `DB_SSL=true`.
3. Execute o `sql/schema.sql` no banco (usamos o MySQL Workbench).
4. Teste a conexão com `node test-db.js`. Se aparecer "Conectou!", está certo.
5. Inicie com `npm start` e abra http://localhost:3000.
6. Crie uma conta em `/cadastro` e entre em `/login`.

## Colocando no ar

O banco fica no Aiven e o site no Render.

1. No Aiven, crie um serviço MySQL. Atenção: o plano gratuito de MySQL do Aiven foi encerrado no fim de 2026, então usamos o plano Developer, que é pago (usamos o crédito de teste da conta).
2. Copie host, porta, usuário e senha, e baixe o certificado `ca.pem` para a pasta `config/`. O certificado pode ir para o GitHub, o `.env` não.
3. Rode o `sql/schema.sql` no banco `defaultdb`. No Aiven não se usa `CREATE DATABASE`.
4. Suba o código para o GitHub.
5. No Render, crie um Web Service apontando para o repositório, com Build Command `npm install` e Start Command `node app.js`.
6. Em Environment, cadastre `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_SSL=true` e `SESSION_SECRET`.
7. Faça o deploy.

No plano gratuito o Render põe o site para dormir depois de uns 15 minutos sem acesso. Vale abrir o link alguns minutos antes de apresentar.
