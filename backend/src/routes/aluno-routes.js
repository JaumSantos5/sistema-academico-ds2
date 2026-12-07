const express = require("express");
const AlunoController = require("../controller/aluno-controller");
const router = express.Router();

router.get("/", AlunoController.listar);
router.get("/:id", AlunoController.buscarPorId);
router.post("/", AlunoController.cadastrar);
router.put("/:id", AlunoController.atualizar);
router.delete("/:id", AlunoController.remover);

module.exports = router;