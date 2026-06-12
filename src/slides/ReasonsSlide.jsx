import { useRef } from 'react'
import gsap from 'gsap'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import { story } from '../data/story'

export default function ReasonsSlide({ active }) {
  const root = useRef(null)

  useSlideAnimation(root, active, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.reasons-title', { opacity: 0, y: 22, duration: 0.6 })
      .from('.reason-row', {
        opacity: 0,
        y: 30,
        stagger: 0.22,
        duration: 0.6,
        ease: 'power3.out',
      })
      .from('.reason-heart', { scale: 0, stagger: 0.22, duration: 0.4, ease: 'back.out(2.5)' }, '-=1.1')
  })

  return (
    <div className="slide slide--reasons" ref={root}>
      <div className="slide-inner">
        <h2 className="reasons-title">Motivos pra te amar</h2>
        <ul className="reasons-list">
          {story.reasons.map((r) => (
            <li className="reason-row" key={r}>
              <span className="reason-heart">💗</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
