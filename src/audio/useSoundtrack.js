import { useCallback, useEffect, useRef, useState } from 'react'
import { story } from '../data/story'

// Ponto onde a música começa, em segundos (pula a introdução muda do arquivo)
const START_AT = 15

// Toca a música do casal (mp3) em loop, a partir do primeiro toque.
// O loop é manual para que cada repetição também recomece em START_AT.
export function useSoundtrack() {
  const audioRef = useRef(null)
  const started = useRef(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const a = new Audio(story.song.file)
    a.volume = 0.6
    a.preload = 'auto'

    const seekToStart = () => {
      // -0.5 de tolerância: não re-pula se já está depois do ponto
      if (a.currentTime < START_AT - 0.5) {
        try {
          a.currentTime = START_AT
        } catch {
          /* metadata ainda não carregada — outros gatilhos cobrem */
        }
      }
    }
    a.addEventListener('loadedmetadata', seekToStart)

    const onEnded = () => {
      try {
        a.currentTime = START_AT
      } catch {
        /* improvável aqui; o loadedmetadata já passou */
      }
      a.play().catch(() => {})
    }
    a.addEventListener('ended', onEnded)

    audioRef.current = a
    return () => {
      a.removeEventListener('loadedmetadata', seekToStart)
      a.removeEventListener('ended', onEnded)
      a.pause()
      audioRef.current = null
    }
  }, [])

  // Navegadores exigem um gesto do usuário para iniciar o áudio.
  // No celular o arquivo só carrega DEPOIS do gesto, então o pulo pros 15s
  // é aplicado em camadas: antes do play, quando o play resolve e, se ainda
  // assim não pegou, no primeiro instante em que o tempo avança.
  const start = useCallback(() => {
    if (started.current || !audioRef.current) return
    const a = audioRef.current

    const seek = () => {
      if (a.currentTime < START_AT - 0.5) {
        try {
          a.currentTime = START_AT
        } catch {
          /* sem metadata ainda */
        }
      }
    }

    seek()
    a.play()
      .then(() => {
        started.current = true
        seek()
        if (a.currentTime < START_AT - 0.5) {
          const fixOnce = () => {
            seek()
            if (a.currentTime >= START_AT - 0.5) {
              a.removeEventListener('timeupdate', fixOnce)
            }
          }
          a.addEventListener('timeupdate', fixOnce)
        }
      })
      .catch(() => {
        /* bloqueado pelo navegador — tenta no próximo toque */
      })
  }, [])

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const nm = !m
      if (audioRef.current) audioRef.current.muted = nm
      return nm
    })
  }, [])

  return { muted, start, toggleMute }
}
