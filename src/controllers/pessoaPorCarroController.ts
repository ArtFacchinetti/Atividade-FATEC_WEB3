import { Request, Response } from "express"
import { prisma } from "../prisma/client"

export class PessoaPorCarroController {

  // Vincular uma pessoa a um carro
  async vincular(req: Request, res: Response) {
    try {
      const { pessoaId, carroId } = req.body

      const registro = await prisma.pessoaPorCarro.create({
        data: {
          pessoaId,
          carroId
        }
      })

      res.status(201).json(registro)
    } catch (error: any) {
      // Checa se já existe
      if (error.code === "P2002") {
        return res.status(400).json({ erro: "Essa pessoa já está vinculada a esse carro" })
      }
      res.status(500).json({ erro: "Erro ao vincular pessoa a carro" })
    }
  }

  // Listar todos os carros de uma pessoa
  async listarCarrosPorPessoa(req: Request, res: Response) {
    try {
      const { pessoaId } = req.params

      const carros = await prisma.pessoaPorCarro.findMany({
        where: { pessoaId: Number(pessoaId) },
        include: { carro: true }
      })

      res.json(carros.map(c => c.carro))
    } catch (error) {
      res.status(500).json({ erro: "Erro ao listar carros da pessoa" })
    }
  }

  // Remover vínculo
  async removerVinculo(req: Request, res: Response) {
    try {
      const { pessoaId, carroId } = req.params

      await prisma.pessoaPorCarro.delete({
        where: {
          pessoaId_carroId: {
            pessoaId: Number(pessoaId),
            carroId: Number(carroId)
          }
        }
      })

      res.json({ mensagem: "Vínculo removido com sucesso" })
    } catch (error) {
      res.status(500).json({ erro: "Erro ao remover vínculo" })
    }
  }
}