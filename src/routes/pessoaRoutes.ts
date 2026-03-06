import { Router } from "express"
import { PessoaController } from "../controllers/pessoaController"

const router = Router()
const pessoaController = new PessoaController()

router.get("/pessoas/health", (req, res) => {res.send("Rota funcionando!")})
router.post("/pessoas", pessoaController.criar)
router.get("/pessoas", pessoaController.listar)
router.get("/pessoas/:id", pessoaController.buscarPorId)
router.put("/pessoas/:id", pessoaController.atualizar)
router.delete("/pessoas/:id", pessoaController.excluir)

export default router