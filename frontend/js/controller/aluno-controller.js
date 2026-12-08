const AlunoController = {
  idEdicao: null,
  definindoCarregando: false,
  definirCarregando(carregando) {
    this.definindoCarregando = carregando;
    document.querySelector("#botao-salvar").disabled = carregando;
  },
  async atualizarTela() {
    const resultado = await AlunoService.listar();
    AlunoView.exibirAlunos(resultado.dados);
  },
  cancelarEdicao() {
    this.idEdicao = null;
    AlunoView.limparFormulario();
    AlunoView.modoEdicao(false);
  },
  async editar(id) {
    try {
      const resultado = await AlunoService.buscarPorId(id);
      this.idEdicao = resultado.aluno.id;
      AlunoView.preencherFormulario(resultado.aluno);
      AlunoView.modoEdicao(true);
      AlunoView.exibirMensagem("Edite os dados e clique em Atualizar aluno.", "informacao");
      document.querySelector("#form-aluno").scrollIntoView({ behavior: "smooth" });
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    }
  },
  async excluir(id) {
    if (!confirm("Deseja realmente excluir este aluno?")) return;
    try {
      await AlunoService.excluir(id);
      if (String(this.idEdicao) === String(id)) this.cancelarEdicao();
      AlunoView.exibirMensagem("Aluno excluído com sucesso.");
      await this.atualizarTela();
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    }
  },
  async salvar(evento) {
    evento.preventDefault();
    if (this.definindoCarregando) return;
    const validacao = AlunoModel.prepararCadastro(AlunoView.lerDadosFormulario());
    if (!validacao.sucesso) return AlunoView.exibirMensagem(validacao.mensagem, "erro");
    this.definirCarregando(true);
    try {
      if (this.idEdicao === null) {
        await AlunoService.cadastrar(validacao.dados);
        AlunoView.exibirMensagem("Aluno cadastrado com sucesso.");
      } else {
        await AlunoService.atualizar(this.idEdicao, validacao.dados);
        AlunoView.exibirMensagem("Aluno atualizado com sucesso.");
      }
      this.cancelarEdicao();
      await this.atualizarTela();
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    } finally {
      this.definirCarregando(false);
    }
  },
  async iniciar() {
    document.querySelector("#form-aluno").addEventListener("submit", evento => this.salvar(evento));
    document.querySelector("#botao-cancelar").addEventListener("click", () => this.cancelarEdicao());
    document.querySelector("#corpo-tabela").addEventListener("click", evento => {
      const botao = evento.target.closest("button[data-acao][data-id]");
      if (!botao) return;
      if (botao.dataset.acao === "editar") this.editar(botao.dataset.id);
      if (botao.dataset.acao === "excluir") this.excluir(botao.dataset.id);
    });
    try {
      await this.atualizarTela();
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    }
  }
};

AlunoController.iniciar();
