import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import { story } from '../data/story'

const start = new Date(story.startDate)

function liveParts() {
  const diff = Date.now() - start.getTime()
  const days = Math.floor(diff / 86400000)
  const h = Math.floor((diff % 86400000) / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return { days, h, m, s }
}

export default function TimeTogetherSlide({ active }) {
  const root = useRef(null)
  const numRef = useRef(null)
  const [clock, setClock] = useState(liveParts())

  // relógio ao vivo (só enquanto o slide está ativo)
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setClock(liveParts()), 1000)
    return () => clearInterval(id)
  }, [active])

  useSlideAnimation(root, active, () => {
    const counter = { v: 0 }
    const days = liveParts().days
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.tt-pre', { opacity: 0, y: 24, duration: 0.6 })
      .from(numRef.current, { scale: 0.4, opacity: 0, duration: 0.8, ease: 'back.out(1.6)' }, '-=0.2')
      .to(
        counter,
        {
          v: days,
          duration: 2.2,
          ease: 'expo.out',
          onUpdate: () => {
            numRef.current.textContent = Math.floor(counter.v).toLocaleString('pt-BR')
          },
        },
        '<'
      )
      // "assenta" com um pulso curto quando a contagem termina
      .to(numRef.current, { scale: 1.06, duration: 0.16, ease: 'power2.out' }, '-=0.25')
      .to(numRef.current, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)' })
      .from('.tt-unit', { opacity: 0, letterSpacing: '12px', duration: 0.8 }, '-=0.5')
      .from('.tt-clock', { opacity: 0, y: 16, duration: 0.6 }, '-=0.3')

    // halo atrás do número respirando devagar
    gsap.to('.tt-halo', {
      scale: 1.25,
      opacity: 0.5,
      repeat: -1,
      yoyo: true,
      duration: 2.6,
      ease: 'sine.inOut',
    })
  })

  return (
    <div className="slide slide--time" ref={root}>
      <div className="slide-inner">
        <p className="tt-pre">Estamos juntos há</p>
        <div className="tt-stage">
          <div className="tt-halo" aria-hidden="true" />
          <div className="tt-number" ref={numRef}>0</div>
        </div>
        <p className="tt-unit">dias</p>
        <p className="tt-clock">
          e mais {clock.h}h {clock.m}m <b>{clock.s}s</b>… e contando 💞
        </p>
      </div>
    </div>
  )
}
