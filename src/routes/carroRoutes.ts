import { Router } from "express"
import { CarroController } from "../controllers/carroController"

const router = Router()
const carroController = new CarroController()

router.get("/carros/health", (req, res) => {res.send("Rota funcionando!")})
router.post("/carros", carroController.criar)
router.get("/carros", carroController.listar)
router.get("/carros/:id", carroController.buscarPorId)
router.put("/carros/:id", carroController.atualizar)
router.delete("/carros/:id", carroController.excluir)

export default router