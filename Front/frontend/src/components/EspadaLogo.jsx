// Espada em pixel art desenhada com texto: cada letra é uma cor.
const GRADE = [
  '.........ww',
  '........wWw',
  '.......wWw.',
  '......wWw..',
  '.....wWw...',
  '.g..wWw....',
  '.gg.wWw....',
  '..ggWw.....',
  '...gg......',
  '..dgg......',
  '.dd..g.....'
]
const CORES = { w: '#e8eef8', W: '#aab6cc', g: '#f0b73a', d: '#8a4f2a' }

export default function EspadaLogo() {
  const quadrados = []
  GRADE.forEach((linha, y) => {
    for (let x = 0; x < linha.length; x++) {
      const cor = CORES[linha[x]]
      if (cor) quadrados.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={cor} />)
    }
  })
  return (
    <svg className="wt-espada" viewBox="0 0 11 11" aria-hidden="true">
      {quadrados}
    </svg>
  )
}
