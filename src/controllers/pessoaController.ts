import { Request, Response } from "express"
import { prisma } from "../prisma/client"

export class PessoaController {

  async criar(req: Request, res: Response) {
    try {
      const { nome, email } = req.body

      const pessoa = await prisma.pessoa.create({
        data: {
          nome,
          email
        }
      })

      res.status(201).json(pessoa)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao criar pessoa" })
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const pessoas = await prisma.pessoa.findMany()

      res.json(pessoas)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao listar pessoas" })
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const { id } = req.params

      const pessoa = await prisma.pessoa.findUnique({
        where: {
          id: Number(id)
        }
      })

      if (!pessoa) {
        return res.status(404).json({ erro: "Pessoa não encontrada" })
      }

      res.json(pessoa)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao buscar pessoa" })
    }
  }

  async atualizar(req: Request, res: Response) {
    try {
      const { id } = req.params
      const { nome, email } = req.body

      const pessoa = await prisma.pessoa.update({
        where: {
          id: Number(id)
        },
        data: {
          nome,
          email
        }
      })

      res.json(pessoa)
    } catch (error) {
      res.status(500).json({ erro: "Erro ao atualizar pessoa" })
    }
  }

  async excluir(req: Request, res: Response) {
    try {
      const { id } = req.params

      await prisma.pessoa.delete({
        where: {
          id: Number(id)
        }
      })

      res.json({ mensagem: "Pessoa excluída com sucesso" })
    } catch (error) {
      res.status(500).json({ erro: "Erro ao excluir pessoa" })
    }
  }
}