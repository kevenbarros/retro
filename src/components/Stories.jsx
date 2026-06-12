import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ProgressBars from './ProgressBars'
import { useSoundtrack } from '../audio/useSoundtrack'

const DEFAULT_DURATION = 6000
const TRANSITION = 0.7

// Orquestra os slides: navegação por toque/clique/teclado, auto-avanço, pause
// e a transição de deslize entre slides (sobe ao avançar, desce ao voltar).
export default function Stories({ slides }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // Slides com `hold` (ex.: quiz) seguram o tempo até chamarem release().
  // `releasedAt` guarda qual índice já foi liberado; derivar `held` de forma
  // síncrona evita a barra de progresso piscar ao chegar no slide.
  const [releasedAt, setReleasedAt] = useState(-1)
  const held = !!slides[index].hold && releasedAt !== index
  const slideRefs = useRef([])
  const prevIndex = useRef(0)
  const { muted, start, toggleMute } = useSoundtrack()

  const next = useCallback(() => {
    setIndex((i) => Math.min(i + 1, slides.length - 1))
  }, [slides.length])

  const prev = useCallback(() => {
    setIndex((i) => Math.max(i - 1, 0))
  }, [])

  const release = useCallback(() => setReleasedAt(index), [index])

  // Saiu do slide liberado → limpa, para que ele segure de novo numa revisita
  useEffect(() => {
    if (releasedAt !== -1 && releasedAt !== index) setReleasedAt(-1)
  }, [index, releasedAt])

  // Posição inicial: só o slide ativo na tela, o resto abaixo.
  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      if (el) gsap.set(el, { yPercent: i === 0 ? 0 : 100, scale: 1 })
    })
  }, [])

  // Transição quando o índice muda. Invariante: só o slide ativo fica em yPercent 0.
  useEffect(() => {
    const from = prevIndex.current
    if (from === index) return
    const incoming = slideRefs.current[index]
    const outgoing = slideRefs.current[from]
    if (!incoming || !outgoing) return

    gsap.killTweensOf([incoming, outgoing])
    const ease = 'power3.inOut'

    if (index > from) {
      // Avançar: novo sobe por cima; o antigo recua escurecendo (profundidade).
      gsap.set(incoming, { yPercent: 100, scale: 1, filter: 'brightness(1)' })
      gsap.to(incoming, { yPercent: 0, duration: TRANSITION, ease })
      gsap.to(outgoing, {
        scale: 0.92,
        filter: 'brightness(0.45)',
        duration: TRANSITION,
        ease,
        onComplete: () =>
          gsap.set(outgoing, { yPercent: 100, scale: 1, filter: 'brightness(1)' }),
      })
    } else {
      // Voltar: o atual desce e revela o anterior, que clareia e volta ao tamanho.
      gsap.set(incoming, { yPercent: 0, scale: 0.92, filter: 'brightness(0.45)' })
      gsap.to(incoming, { scale: 1, filter: 'brightness(1)', duration: TRANSITION, ease })
      gsap.fromTo(
        outgoing,
        { yPercent: 0 },
        { yPercent: 100, duration: TRANSITION, ease }
      )
    }

    prevIndex.current = index
  }, [index])

  // Auto-avanço (respeita a duração própria de cada slide; não corre se está "seguro")
  const duration = slides[index].duration ?? DEFAULT_DURATION
  useEffect(() => {
    if (paused || held) return
    if (index >= slides.length - 1) return
    const t = setTimeout(next, duration)
    return () => clearTimeout(t)
  }, [index, paused, held, next, slides.length, duration])

  // Teclado (avançar fica bloqueado enquanto um slide interativo segura o tempo)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' && !held) next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === ' ') {
        e.preventDefault()
        setPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, held])

  // Clique: terço esquerdo volta, resto avança (e reinicia ao fim).
  // Também é o gesto que libera o áudio (exigência dos navegadores).
  // Enquanto "seguro" (quiz), só deixa voltar — avançar exige responder.
  const onClick = (e) => {
    start()
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    if (x < rect.width * 0.33) prev()
    else if (held) return
    else if (index >= slides.length - 1) setIndex(0)
    else next()
  }

  return (
    <div
      className="stories"
      onClick={onClick}
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
      onPointerLeave={() => setPaused(false)}
    >
      <ProgressBars
        count={slides.length}
        current={index}
        duration={duration}
        paused={paused}
        held={held}
      />

      <button
        className="mute-btn"
        aria-label={muted ? 'Ativar som' : 'Silenciar'}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation()
          start()
          toggleMute()
        }}
      >
        {muted ? '🔇' : '🔊'}
      </button>
      <div className="stories-viewport">
        {slides.map((s, i) => {
          const Slide = s.Component
          return (
            <div
              className="slide-wrap"
              key={s.id}
              ref={(el) => (slideRefs.current[i] = el)}
              style={{ zIndex: i }}
            >
              <Slide active={i === index} release={release} />
            </div>
          )
        })}
      </div>

      <div className="stories-hint">
        {held
          ? 'responda para continuar 😉'
          : index < slides.length - 1
            ? 'toque para avançar'
            : 'fim · toque para reiniciar'}
      </div>
    </div>
  )
}
