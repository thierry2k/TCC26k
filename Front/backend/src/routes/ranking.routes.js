import { Router } from 'express'
import { eq } from 'drizzle-orm'
import { db } from '../db/index.js'
import { usuarios } from '../db/schemas/usuarios.js'
import { tarefas } from '../db/schemas/tarefas.js'
import { autenticar } from '../middlewares/auth.middleware.js'

const router = Router()

const XP_POR_PRIORIDADE = {
  baixa: 10,
  media: 20,
  alta: 30
}

// PLACAR GLOBAL (RANKING)
router.get('/', autenticar, async (req, res) => {
  try {
    // 1. Busca todos os usuários cadastrados
    const listaUsuarios = await db
      .select({
        id: usuarios.id,
        nome: usuarios.nome
      })
      .from(usuarios)

    // 2. Busca todas as tarefas concluídas de todos os usuários
    const tarefasConcluidas = await db
      .select({
        usuarioId: tarefas.usuarioId,
        prioridade: tarefas.prioridade
      })
      .from(tarefas)
      .where(eq(tarefas.concluida, true))

    // 3. Soma o XP de cada usuário usando a mesma regra do frontend
    const xpPorUsuario = {}
    for (const t of tarefasConcluidas) {
      const pontos = XP_POR_PRIORIDADE[t.prioridade] ?? 0
      xpPorUsuario[t.usuarioId] = (xpPorUsuario[t.usuarioId] || 0) + pontos
    }

    // 4. Monta o placar, ordena do maior XP para o menor e pega o Top 10
    const placar = listaUsuarios
      .map((u) => ({
        id: u.id,
        nome: u.nome,
        xp: xpPorUsuario[u.id] || 0
      }))
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 10)

    return res.status(200).json(placar)
  } catch (erro) {
    console.error('Erro ao carregar placar global:', erro)
    return res.status(500).json({ erro: 'Erro ao carregar placar global.' })
  }
})

export default router
