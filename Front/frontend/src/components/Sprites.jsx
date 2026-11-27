// Desenhos em pixel art feitos com texto.
// Cada letra é uma cor (veja o objeto "cores" de cada desenho) e "." é vazio.
// Para mudar um desenho, é só editar as letras.

function Pixels({ grade, cores, x = 0, y = 0 }) {
  const retangulos = []
  grade.forEach((linha, j) => {
    let i = 0
    while (i < linha.length) {
      const letra = linha[i]
      if (letra === '.' || letra === ' ' || !cores[letra]) {
        i++
        continue
      }
      let fim = i
      while (fim + 1 < linha.length && linha[fim + 1] === letra) fim++
      retangulos.push(
        <rect key={`${j}-${i}`} x={x + i} y={y + j} width={fim - i + 1} height={1} fill={cores[letra]} />
      )
      i = fim + 1
    }
  })
  return <g>{retangulos}</g>
}

function Quadro({ largura, altura, className, children, titulo }) {
  return (
    <svg
      className={`wt-sprite ${className ?? ''}`}
      viewBox={`0 0 ${largura} ${altura}`}
      style={{ width: `calc(${largura} * var(--wt-px))`, height: `calc(${altura} * var(--wt-px))` }}
      aria-hidden={titulo ? undefined : 'true'}
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
    >
      {children}
    </svg>
  )
}

/* ------------------------------ Herói ------------------------------ */

const HEROI_CORES = {
  p: '#d8402f', // pluma
  h: '#b9c4d8', // aço
  H: '#8795b0', // aço escuro
  k: '#1a1d2e', // viseira
  b: '#3f6fb5', // túnica
  B: '#2d4f87',
  g: '#f0b73a', // escudo
  G: '#b57c16',
  l: '#2b2f4a', // calça
  d: '#5a3a22' // bota
}

const HEROI_CORPO = [
  '....pp........',
  '...pppp.......',
  '...hhhhh......',
  '..hhhhhhH.....',
  '..hhkkkkH.....',
  '..hhhhhhH.....',
  '...hhhhH......',
  '..bbbbbbb.....',
  '.gbbbbbbbbH...',
  'ggGbbbbbbbbH..',
  'gGGbBBbbbbbH..',
  '.gGbbbbbbb....',
  '...BBBBBB.....'
]

const PERNAS_A = [
  '...ll..ll.....',
  '...ll..ll.....',
  '..dd...ddd....'
]
const PERNAS_B = [
  '....ll.ll.....',
  '...ll...ll....',
  '...dd...dd....'
]

export function Heroi({ className }) {
  return (
    <Quadro largura={14} altura={16} className={`wt-heroi-sprite ${className ?? ''}`}>
      <Pixels grade={HEROI_CORPO} cores={HEROI_CORES} />
      <g className="wt-pernas-a">
        <Pixels grade={PERNAS_A} cores={HEROI_CORES} y={13} />
      </g>
      <g className="wt-pernas-b">
        <Pixels grade={PERNAS_B} cores={HEROI_CORES} y={13} />
      </g>
      {/* espada: gira em volta da mão */}
      <g className="wt-lamina">
        <rect x="11" y="2" width="1" height="7" fill="#e8eef8" />
        <rect x="12" y="2" width="1" height="7" fill="#aab6cc" />
        <rect x="10" y="9" width="4" height="1" fill="#f0b73a" />
        <rect x="11" y="10" width="2" height="2" fill="#5a3a22" />
      </g>
    </Quadro>
  )
}

/* ----------------------------- Monstros ----------------------------- */

const SLIME = [
  '....gggg....',
  '..ggggGggg..',
  '.gggggGgggg.',
  '.ggkkggkkgg.',
  '.ggkwggkwgg.',
  'gggggggggggg',
  'ggggkkkkgggg',
  'gggggggggggg',
  '.gggggggggg.'
]
const SLIME_CORES = { g: '#56c26a', G: '#9be8a6', k: '#16301f', w: '#ffffff' }

const MORCEGO = [
  '.....p..p.....',
  'p....pppp....p',
  'pp..pppppp..pp',
  'pppppprrpppppp',
  'pppppppppppppp',
  'pp.pp.pp.pp.pp',
  'p...p....p...p'
]
const MORCEGO_CORES = { p: '#7a4fb5', r: '#ff4d4d' }

const GOBLIN = [
  'g..gggggg..g.',
  'ggggggggggggg',
  '.ggyggggyggg.',
  '..gggggggg...',
  '..gwgwgwgg...',
  '...gggggg....',
  '..bbbbbbbb...',
  '.gbbbbbbbbg..',
  'cgbbbbbbbbg..',
  'cc.bbbbbb....',
  'cc.bb..bb....',
  'c..gg..gg....'
]
const GOBLIN_CORES = { g: '#8aa83a', y: '#ffe14d', w: '#f4f0dc', b: '#7a4a24', c: '#a0702f' }

const CAVALEIRO = [
  '...h......h.....',
  '...hh....hh.....',
  '....aaaaaaa.....',
  '...aaaaaaaaa....',
  '...aeeaaaeea....',
  '...aaaaaaaaa....',
  '....aaaaaaa.....',
  '..AAaaaaaaaAA...',
  '.AAAaaAAAaaAAA..',
  'ww.AAaaAAAaaAA..',
  'wW..aaaaaaaaa...',
  'wW..aaarrraaa...',
  'wW..aaarrraaa...',
  'wW..aaaaaaaaa...',
  'ww...aa...aa....',
  'gg...aa...aa....',
  '.d...dd...dd....'
]
const CAVALEIRO_CORES = {
  a: '#2d2f4a',
  A: '#4d5280',
  e: '#ff3b3b',
  h: '#d8d2bd',
  r: '#9b2226',
  w: '#e8eef8',
  W: '#aab6cc',
  g: '#f0b73a',
  d: '#17182a'
}

export function Monstro({ tipo, className }) {
  if (tipo === 'slime') {
    return (
      <Quadro largura={12} altura={9} className={`wt-monstro-sprite ${className ?? ''}`}>
        <Pixels grade={SLIME} cores={SLIME_CORES} />
      </Quadro>
    )
  }
  if (tipo === 'morcego') {
    return (
      <Quadro largura={14} altura={7} className={`wt-monstro-sprite ${className ?? ''}`}>
        <Pixels grade={MORCEGO} cores={MORCEGO_CORES} />
      </Quadro>
    )
  }
  if (tipo === 'goblin') {
    return (
      <Quadro largura={13} altura={12} className={`wt-monstro-sprite ${className ?? ''}`}>
        <Pixels grade={GOBLIN} cores={GOBLIN_CORES} />
      </Quadro>
    )
  }
  return (
    <Quadro largura={16} altura={17} className={`wt-monstro-sprite ${className ?? ''}`}>
      <Pixels grade={CAVALEIRO} cores={CAVALEIRO_CORES} />
    </Quadro>
  )
}
