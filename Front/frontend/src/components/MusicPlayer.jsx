
import { useEffect, useRef, useState } from 'react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [tocando, setTocando] = useState(false)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.35
    }
  }, [])

  async function alternarMusica() {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
      } catch (erro) {
        console.error('Erro no áudio:', erro.name, erro.message)
      }
    } else {
      audio.pause()
    }
  }

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src="/audio/adventure.mp3"
        loop
        preload="auto"
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onError={() => console.error('Arquivo de áudio não encontrado ou inválido.')}
      />

      <button
        type="button"
        className="music-button"
        onClick={alternarMusica}
        title={tocando ? 'Pausar música' : 'Tocar música'}
        aria-label={tocando ? 'Pausar música' : 'Tocar música'}
      >
        {tocando ? 'Ⅱ' : '▶'}
      </button>
    </div>
  )
}
