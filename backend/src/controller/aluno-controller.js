const AlunoModel = require("../model/aluno-model");

function responder(res, resultado, mensagemSucesso) {
  if (!resultado.sucesso) return res.status(resultado.status).json({ mensagem: resultado.mensagem });
  if (mensagemSucesso) return res.status(resultado.status).json({ mensagem: mensagemSucesso, aluno: resultado.aluno });
  return res.status(resultado.status).json(resultado);
}

const AlunoController = {
  listar(req, res) {
    return res.status(200).json(AlunoModel.listar());
  },
  buscarPorId(req, res) {
    return responder(res, AlunoModel.buscarPorId(req.params.id));
  },
  cadastrar(req, res) {
    return responder(res, AlunoModel.cadastrar(req.body), "Aluno cadastrado com sucesso.");
  },
  atualizar(req, res) {
    return responder(res, AlunoModel.atualizar(req.params.id, req.body), "Aluno atualizado com sucesso.");
  },
  remover(req, res) {
    return responder(res, AlunoModel.remover(req.params.id));
  }
};

module.exports = AlunoController;