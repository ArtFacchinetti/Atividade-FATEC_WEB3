import { Router } from "express"
import { PessoaPorCarroController } from "../controllers/pessoaPorCarroController"

const router = Router()
const controller = new PessoaPorCarroController()

// Vincular pessoa a carro
router.post("/pessoa-por-carro", controller.vincular)

// Listar carros de uma pessoa
router.get("/pessoa-por-carro/:pessoaId/carros", controller.listarCarrosPorPessoa)

// Remover vínculo
router.delete("/pessoa-por-carro/:pessoaId/:carroId", controller.removerVinculo)

export default router