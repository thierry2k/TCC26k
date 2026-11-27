
import { Router } from 'express'
import { eq, and } from 'drizzle-orm'
import { db } from '../db/index.js'
import { tarefas } from '../db/schemas/tarefas.js'
import { autenticar } from '../middlewares/auth.middleware.js'

const router = Router()

// LISTAR TAREFAS
router.get('/', autenticar, async (req, res) => {
  try {
    const lista = await db
      .select()
      .from(tarefas)
      .where(eq(tarefas.usuarioId, req.usuarioId))

    return res.status(200).json(lista)
  } catch (erro) {
    console.error('Erro ao listar tarefas:', erro)
    return res.status(500).json({ erro: 'Erro ao listar tarefas.' })
  }
})

// CRIAR TAREFA
router.post('/', autenticar, async (req, res) => {
  try {
    const { titulo, prazo, prioridade, categoria } = req.body
    console.log('CRIAR TAREFA recebeu prazo:', prazo)
    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ erro: 'O título é obrigatório.' })
    }

    let prazoFormatado = null


    if (prazo) {
      const texto = String(prazo)
      prazoFormatado = new Date(texto.length === 10 ? `${texto}T00:00:00.000Z` : texto)
      if (Number.isNaN(prazoFormatado.getTime())) {
        return res.status(400).json({ erro: 'Prazo inválido.' })
      }
    }

    const [novaTarefa] = await db
      .insert(tarefas)
      .values({
        titulo: titulo.trim(),
        prazo: prazoFormatado,
        prioridade: prioridade || 'media',
        categoria: categoria || 'Geral',
        usuarioId: req.usuarioId
      })
      .returning()

    return res.status(201).json(novaTarefa)
  } catch (erro) {
    console.error('Erro ao criar tarefa:', erro)
    return res.status(500).json({ erro: 'Erro ao criar tarefa.' })
  }
})

// CONCLUIR OU REABRIR TAREFA
router.patch('/:id', autenticar, async (req, res) => {
  try {
    const { concluida } = req.body

    if (typeof concluida !== 'boolean') {
      return res.status(400).json({
        erro: 'Informe se a tarefa está concluída.'
      })
    }

    const [tarefaAtualizada] = await db
      .update(tarefas)
      .set({ concluida })
      .where(
        and(
          eq(tarefas.id, req.params.id),
          eq(tarefas.usuarioId, req.usuarioId)
        )
      )
      .returning()

    if (!tarefaAtualizada) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' })
    }

    return res.status(200).json(tarefaAtualizada)
  } catch (erro) {
    console.error('Erro ao atualizar tarefa:', erro)
    return res.status(500).json({ erro: 'Erro ao atualizar tarefa.' })
  }
})

// EXCLUIR TAREFA
router.delete('/:id', autenticar, async (req, res) => {
  try {
    const [tarefaExcluida] = await db
      .delete(tarefas)
      .where(
        and(
          eq(tarefas.id, req.params.id),
          eq(tarefas.usuarioId, req.usuarioId)
        )
      )
      .returning()

    if (!tarefaExcluida) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' })
    }

    return res.status(200).json({
      mensagem: 'Tarefa excluída com sucesso.'
    })
  } catch (erro) {
    console.error('Erro ao excluir tarefa:', erro)
    return res.status(500).json({ erro: 'Erro ao excluir tarefa.' })
  }
})

export default router
