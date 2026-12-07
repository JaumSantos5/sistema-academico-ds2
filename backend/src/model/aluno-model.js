const alunos = [];
let proximoId = 1;

const campos = ["ra", "nome", "email", "curso", "turma"];

function normalizar(valor) {
  return String(valor ?? "").trim();
}

function converterId(id) {
  const texto = String(id ?? "");
  const numero = Number(texto);
  return /^\d+$/.test(texto) && Number.isSafeInteger(numero) && numero > 0 ? numero : null;
}

function validarDados(dados = {}, idIgnorado = null) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return { sucesso: false, status: 400, mensagem: "Dados inválidos." };
  }
  const aluno = Object.fromEntries(campos.map(campo => [campo, normalizar(dados[campo])]));
  if (campos.some(campo => !aluno[campo])) {
    return { sucesso: false, status: 400, mensagem: "Todos os campos são obrigatórios." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(aluno.email)) {
    return { sucesso: false, status: 400, mensagem: "Informe um e-mail válido." };
  }
  if (alunos.some(item => item.ra === aluno.ra && item.id !== idIgnorado)) {
    return { sucesso: false, status: 409, mensagem: "Já existe um aluno com esse RA." };
  }
  return { sucesso: true, dados: aluno };
}

function listar() {
  return { total: alunos.length, dados: alunos.map(aluno => ({ ...aluno })) };
}

function buscarPorId(id) {
  const numero = converterId(id);
  if (numero === null) return { sucesso: false, status: 400, mensagem: "Informe um ID válido." };
  const aluno = alunos.find(item => item.id === numero);
  if (!aluno) return { sucesso: false, status: 404, mensagem: "Aluno não encontrado." };
  return { sucesso: true, status: 200, aluno: { ...aluno } };
}

function cadastrar(dados = {}) {
  const validacao = validarDados(dados);
  if (!validacao.sucesso) return validacao;
  const aluno = { id: proximoId++, ...validacao.dados, ativo: true };
  alunos.push(aluno);
  return { sucesso: true, status: 201, aluno: { ...aluno } };
}

function atualizar(id, dados = {}) {
  const encontrado = buscarPorId(id);
  if (!encontrado.sucesso) return encontrado;
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    return { sucesso: false, status: 400, mensagem: "Dados inválidos." };
  }
  const novosCampos = Object.fromEntries(campos.filter(campo => Object.hasOwn(dados, campo)).map(campo => [campo, dados[campo]]));
  if (Object.keys(novosCampos).length === 0) {
    return { sucesso: false, status: 400, mensagem: "Informe ao menos um campo para atualizar." };
  }
  const validacao = validarDados({ ...encontrado.aluno, ...novosCampos }, encontrado.aluno.id);
  if (!validacao.sucesso) return validacao;
  const indice = alunos.findIndex(item => item.id === encontrado.aluno.id);
  alunos[indice] = { ...alunos[indice], ...validacao.dados };
  return { sucesso: true, status: 200, aluno: { ...alunos[indice] } };
}

function remover(id) {
  const encontrado = buscarPorId(id);
  if (!encontrado.sucesso) return encontrado;
  alunos.splice(alunos.findIndex(item => item.id === encontrado.aluno.id), 1);
  return { sucesso: true, status: 200, mensagem: "Aluno excluído com sucesso." };
}

module.exports = { listar, buscarPorId, cadastrar, atualizar, remover, validarDados, converterId };