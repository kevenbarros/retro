import { useCallback, useEffect, useRef, useState } from 'react'
import { story } from '../data/story'

// Ponto onde a música começa, em segundos (pula a introdução do arquivo)
const START_AT = 10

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
      try {
        a.currentTime = START_AT
      } catch {
        /* metadata ainda não carregada — o listener abaixo resolve */
      }
    }
    if (a.readyState >= 1) seekToStart()
    else a.addEventListener('loadedmetadata', seekToStart, { once: true })

    const onEnded = () => {
      seekToStart()
      a.play().catch(() => {})
    }
    a.addEventListener('ended', onEnded)

    audioRef.current = a
    return () => {
      a.removeEventListener('ended', onEnded)
      a.pause()
      audioRef.current = null
    }
  }, [])

  // Navegadores exigem um gesto do usuário para iniciar o áudio.
  const start = useCallback(() => {
    if (started.current || !audioRef.current) return
    const a = audioRef.current
    if (a.currentTime < START_AT) {
      try {
        a.currentTime = START_AT
      } catch {
        /* sem metadata ainda; o seek do loadedmetadata cobre */
      }
    }
    a.play()
      .then(() => {
        started.current = true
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
