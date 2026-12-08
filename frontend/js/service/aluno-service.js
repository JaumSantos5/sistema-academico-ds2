const AlunoService = {
  endereco: "http://localhost:3002/api/alunos",
  async requisitar(url, opcoes = {}) {
    let resposta;
    try {
      resposta = await fetch(url, opcoes);
    } catch (_) {
      throw new Error("Não foi possível conectar ao backend. Execute npm run dev.");
    }
    let retorno;
    try {
      retorno = await resposta.json();
    } catch (_) {
      throw new Error(`O servidor respondeu com conteúdo inválido (HTTP ${resposta.status}).`);
    }
    if (!resposta.ok) throw new Error(retorno.mensagem || `Erro HTTP ${resposta.status}`);
    return retorno;
  },
  listar() { return this.requisitar(this.endereco); },
  buscarPorId(id) { return this.requisitar(`${this.endereco}/${encodeURIComponent(id)}`); },
  cadastrar(dados) {
    return this.requisitar(this.endereco, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados)
    });
  },
  atualizar(id, dados) {
    return this.requisitar(`${this.endereco}/${encodeURIComponent(id)}`, {
      method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados)
    });
  },
  excluir(id) {
    return this.requisitar(`${this.endereco}/${encodeURIComponent(id)}`, { method: "DELETE" });
  }
};
