import { Router } from 'express'
import { eq } from 'drizzle-orm'
import { db } from '../db/index.js'
import { tarefas } from '../db/schemas/tarefas.js'
import { autenticar } from '../middlewares/auth.middleware.js'

const router = Router()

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

router.post('/', autenticar, async (req, res) => {
  try {
    const { titulo, prazo, prioridade, categoria } = req.body

    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ erro: 'O título é obrigatório.' })
    }

    let prazoFormatado = null

    if (prazo) {
      prazoFormatado = new Date(`${prazo}T00:00:00.000Z`)

      if (Number.isNaN(prazoFormatado.getTime())) {
        return res.status(400).json({ erro: 'Prazo inválido.' })
      }
    }

    console.log('========== CRIANDO TAREFA ==========')
    console.log('Usuário:', req.usuarioId)
    console.log('Prazo recebido:', prazo)
    console.log('Prazo convertido:', prazoFormatado)
    console.log('É Date?', prazoFormatado instanceof Date)
    console.log('====================================')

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

export default router
