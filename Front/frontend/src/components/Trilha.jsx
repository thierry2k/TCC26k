import { useEffect, useRef, useState } from 'react'
import { Heroi, Monstro } from './Sprites.jsx'
import '../trilha.css'

export const META_XP = 600

// Cada marco tem um monstro. Ele é derrotado quando o XP chega no valor do marco.
const MARCOS = [
  { xp: 0, nome: 'Vila' },
  { xp: 150, nome: 'Ponte', monstro: 'slime', inimigo: 'Slime' },
  { xp: 300, nome: 'Mata', monstro: 'morcego', inimigo: 'Morcego' },
  { xp: 450, nome: 'Serra', monstro: 'goblin', inimigo: 'Goblin' },
  { xp: 600, nome: 'Castelo', monstro: 'cavaleiro', inimigo: 'Cavaleiro Negro' }
]

const dormir = (ms) => new Promise((resolver) => setTimeout(resolver, ms))

const TEMPO_ANDAR = 950
const TEMPO_LUTA = 1500

function derrotadosAte(xp) {
  return MARCOS.filter((m) => m.monstro && m.xp <= xp).map((m) => m.nome)
}

export default function Trilha({ xp }) {
  const xpLimitado = Math.min(xp, META_XP)
  const [posicao, setPosicao] = useState(xpLimitado) // XP em que o herói está desenhado
  const [fase, setFase] = useState('parado') // parado | andando | lutando
  const [alvo, setAlvo] = useState(null) // nome do marco cujo monstro está apanhando
  const [derrotados, setDerrotados] = useState(() => derrotadosAte(xp))

  const anterior = useRef(xp)
  const rodada = useRef(0)
  const derrotadosRef = useRef(new Set(derrotados))

  // Ao desmontar, cancela qualquer animação em andamento.
  useEffect(() => {
    return () => {
      rodada.current += 1
    }
  }, [])

  useEffect(() => {
    const antes = anterior.current
    anterior.current = xp
    if (xp === antes) return

    const minha = ++rodada.current
    const vivo = () => rodada.current === minha

    async function animar() {
      // XP diminuiu (tarefa reaberta): o herói só volta andando e os monstros reaparecem.
      if (xp < antes) {
        derrotadosRef.current = new Set(derrotadosAte(xp))
        setDerrotados([...derrotadosRef.current])
        setAlvo(null)
        setFase('andando')
        setPosicao(Math.min(xp, META_XP))
        await dormir(TEMPO_ANDAR)
        if (vivo()) setFase('parado')
        return
      }

      const lutas = MARCOS.filter(
        (m) => m.monstro && m.xp <= xp && !derrotadosRef.current.has(m.nome)
      )

      for (const marco of lutas) {
        setFase('andando')
        setPosicao(marco.xp)
        await dormir(TEMPO_ANDAR)
        if (!vivo()) return

        setFase('lutando')
        setAlvo(marco.nome)
        await dormir(TEMPO_LUTA)
        if (!vivo()) return

        derrotadosRef.current.add(marco.nome)
        setDerrotados([...derrotadosRef.current])
        setAlvo(null)
        await dormir(350)
        if (!vivo()) return
      }

      setFase('andando')
      setPosicao(Math.min(xp, META_XP))
      await dormir(TEMPO_ANDAR)
      if (vivo()) setFase('parado')
    }

    animar()
  }, [xp])

  const percentual = (posicao / META_XP) * 100
  const lutando = fase === 'lutando'

  return (
    <div
      className="wt-cena"
      role="img"
      aria-label={`Guerreiro com ${xp} de ${META_XP} XP na trilha até o castelo`}
    >
      <div className="wt-estrelas" aria-hidden="true" />
      <div className="wt-lua" aria-hidden="true" />

      <svg className="wt-castelo" viewBox="0 0 120 90" aria-hidden="true">
        <g fill="var(--wt-castelo)">
          <rect x="10" y="40" width="100" height="50" />
          <rect x="4" y="20" width="26" height="70" />
          <rect x="90" y="20" width="26" height="70" />
          <rect x="46" y="8" width="28" height="82" />
          {[4, 12, 20].map((x) => <rect key={`a${x}`} x={x} y="14" width="6" height="6" />)}
          {[90, 98, 106].map((x) => <rect key={`b${x}`} x={x} y="14" width="6" height="6" />)}
          {[46, 54, 62, 68].map((x) => <rect key={`c${x}`} x={x} y="2" width="6" height="6" />)}
          {[12, 24, 36, 78, 90, 102].map((x) => <rect key={`d${x}`} x={x} y="34" width="6" height="6" />)}
        </g>
        <g fill="var(--wt-janela)">
          <rect x="14" y="30" width="5" height="8" />
          <rect x="101" y="30" width="5" height="8" />
          <rect x="57" y="22" width="6" height="10" />
          <rect x="57" y="48" width="6" height="10" />
          <rect x="55" y="70" width="10" height="20" />
        </g>
      </svg>

      <svg className="wt-colinas" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 120 L0 70 L60 40 L120 66 L190 28 L260 64 L330 36 L400 70 L470 34 L540 62 L600 44 L600 120 Z" fill="var(--wt-colina-longe)" />
        <path d="M0 120 L0 92 L80 70 L160 94 L250 66 L340 96 L430 72 L520 98 L600 76 L600 120 Z" fill="var(--wt-colina-perto)" />
      </svg>
      <div className="wt-chao" />

      <div className="wt-trilha">
        {MARCOS.map((m) => {
          const esq = `${(m.xp / META_XP) * 100}%`
          const morto = derrotados.includes(m.nome)
          const apanhando = alvo === m.nome
          return (
            <div key={m.nome} className={`wt-marco ${xp >= m.xp ? 'wt-alcancado' : ''}`} style={{ left: esq }}>
              <div className="wt-nome-marco">
                {m.nome}
                <small>{m.xp} XP</small>
              </div>
              {m.monstro && !morto && (
                <div className={`wt-monstro wt-${m.monstro} ${apanhando ? 'wt-apanhando' : ''}`} title={m.inimigo}>
                  <Monstro tipo={m.monstro} />
                  {apanhando && <span className="wt-faisca" aria-hidden="true" />}
                </div>
              )}
              {m.monstro && morto && <div className="wt-bandeira-conquistada" aria-hidden="true" />}
            </div>
          )
        })}

        <div
          className={`wt-heroi ${fase === 'andando' ? 'wt-andando' : ''} ${lutando ? 'wt-lutando' : ''}`}
          style={{ left: `${percentual}%` }}
        >
          <Heroi />
        </div>
      </div>
    </div>
  )
}
