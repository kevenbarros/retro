import { useMemo, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const TONES = ['#ff4d6d', '#ff8fa3', '#ffb3c1', '#ff5c8a', '#ffd6e0', '#e0245e']

// Corações animados.
//   mode="float" -> sobem suaves do fundo (fundo romântico)
//   mode="rain"  -> caem como confete (slide de declaração)
export default function Hearts({ active, count = 22, mode = 'float' }) {
  const root = useRef(null)

  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: gsap.utils.random(0, 100),
        color: gsap.utils.random(TONES),
        size: gsap.utils.random(14, 30),
      })),
    [count]
  )

  useGSAP(
    () => {
      if (!active || !root.current) return
      const h = root.current.offsetHeight
      gsap.utils.toArray('.heart-piece').forEach((el) => {
        const fromY = mode === 'float' ? h + 40 : -40
        const toY = mode === 'float' ? -60 : h + 60
        gsap.set(el, { y: fromY, opacity: 0 })
        const dur = gsap.utils.random(3.5, 6.5)
        const delay = gsap.utils.random(0, 4)
        gsap.to(el, {
          y: toY,
          duration: dur,
          delay,
          ease: 'none',
          repeat: -1,
        })
        gsap.to(el, {
          opacity: gsap.utils.random(0.5, 0.9),
          duration: 0.8,
          delay,
          repeat: -1,
          repeatDelay: dur - 1.6,
          yoyo: true,
        })
        gsap.to(el, {
          x: gsap.utils.random(-35, 35),
          rotation: gsap.utils.random(-25, 25),
          duration: gsap.utils.random(1.6, 3),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      })
    },
    { scope: root, dependencies: [active, mode], revertOnUpdate: true }
  )

  return (
    <div className={`hearts hearts--${mode}`} ref={root} aria-hidden="true">
      {hearts.map((p, i) => (
        <span
          className="heart-piece"
          key={i}
          style={{ left: `${p.left}%`, fontSize: p.size, color: p.color }}
        >
          ❤
        </span>
      ))}
    </div>
  )
}
