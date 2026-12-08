const AlunoView = {
  lerDadosFormulario() {
    return Object.fromEntries(new FormData(document.querySelector("#form-aluno")));
  },
  exibirMensagem(mensagem, tipo = "sucesso") {
    const elemento = document.querySelector("#mensagem");
    elemento.textContent = mensagem;
    elemento.className = `mensagem ${tipo}`;
  },
  exibirAlunos(alunos) {
    const corpo = document.querySelector("#corpo-tabela");
    corpo.replaceChildren();
    for (const aluno of alunos) {
      const linha = document.createElement("tr");
      for (const valor of [aluno.id, aluno.ra, aluno.nome, aluno.email, aluno.curso, aluno.turma, aluno.ativo === false ? "Inativo" : "Ativo"]) {
        const celula = document.createElement("td");
        celula.textContent = valor ?? "";
        linha.append(celula);
      }
      const acoes = document.createElement("td");
      acoes.className = "acoes-tabela";
      for (const [texto, acao, classe] of [["Editar", "editar", "botao-editar"], ["Excluir", "excluir", "botao-excluir"]]) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = texto;
        botao.dataset.acao = acao;
        botao.dataset.id = aluno.id;
        botao.className = classe;
        acoes.append(botao);
      }
      linha.append(acoes);
      corpo.append(linha);
    }
    document.querySelector("#total-alunos").textContent = `Total: ${alunos.length}`;
    document.querySelector("#saida-json").textContent = JSON.stringify(alunos, null, 2);
  },
  preencherFormulario(aluno) {
    for (const chave of ["ra", "nome", "email", "curso", "turma"]) {
      document.querySelector(`#${chave}`).value = aluno[chave] ?? "";
    }
  },
  modoEdicao(ativo) {
    document.querySelector("#titulo-formulario").textContent = ativo ? "Editar aluno" : "Cadastrar aluno";
    document.querySelector("#botao-salvar").textContent = ativo ? "Atualizar aluno" : "Cadastrar aluno";
    document.querySelector("#botao-cancelar").hidden = !ativo;
  },
  limparFormulario() {
    document.querySelector("#form-aluno").reset();
  }
};
