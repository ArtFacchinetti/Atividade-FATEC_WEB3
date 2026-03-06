import { Request, Response } from "express"
import { prisma } from "../prisma/client"

export class CarroController {

  async criar(req: Request, res: Response) {
    try {
      const { modelo, marca, ano } = req.body

      const carro = await prisma.carro.create({
        data: {
          modelo,
          marca,
          ano
        }
      })

      res.status(201).json(carro)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao criar carro" })
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const carros = await prisma.carro.findMany()

      res.json(carros)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao listar carros" })
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const { id } = req.params

      const carro = await prisma.carro.findUnique({
        where: {
          id: Number(id)
        }
      })

      if (!carro) {
        return res.status(404).json({ erro: "Carro não encontrado" })
      }

      res.json(carro)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao buscar carro" })
    }
  }

  async atualizar(req: Request, res: Response) {
    try {
      const { id } = req.params
      const { modelo, marca, ano } = req.body

      const carro = await prisma.carro.update({
        where: {
          id: Number(id)
        },
        data: {
          modelo,
          marca,
          ano
        }
      })

      res.json(carro)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao atualizar carro" })
    }
  }

  async excluir(req: Request, res: Response) {
    try {
      const { id } = req.params

      await prisma.carro.delete({
        where: {
          id: Number(id)
        }
      })

      res.json({ mensagem: "Carro excluído com sucesso" })
    } catch (error) {
      res.status(500).json({ erro: "Erro ao excluir carro" })
    }
  }
}