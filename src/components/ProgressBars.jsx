import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Barras de progresso no topo, estilo "stories".
// `held` = slide interativo segurando o tempo: a barra fica parada no início
// e só começa a correr quando o slide libera (ex.: quiz respondido).
export default function ProgressBars({ count, current, duration, paused, held }) {
  const fillRefs = useRef([])

  useEffect(() => {
    fillRefs.current.forEach((el, i) => {
      if (!el) return
      gsap.killTweensOf(el)
      if (i < current) {
        gsap.set(el, { scaleX: 1 })
      } else if (i === current) {
        if (held) {
          gsap.set(el, { scaleX: 0 })
        } else {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            { scaleX: 1, duration: duration / 1000, ease: 'none' }
          )
        }
      } else {
        gsap.set(el, { scaleX: 0 })
      }
    })
  }, [current, duration, held])

  useEffect(() => {
    const el = fillRefs.current[current]
    if (!el) return
    const tween = gsap.getTweensOf(el)[0]
    if (!tween) return
    if (paused) tween.pause()
    else tween.play()
  }, [paused, current])

  return (
    <div className="progress-bars">
      {Array.from({ length: count }).map((_, i) => (
        <div className="progress-track" key={i}>
          <div
            className="progress-fill"
            ref={(el) => (fillRefs.current[i] = el)}
          />
        </div>
      ))}
    </div>
  )
}
