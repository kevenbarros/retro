import { useRef } from 'react'
import gsap from 'gsap'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import Photo from '../components/Photo'
import { story } from '../data/story'

export default function ShareCardSlide({ active }) {
  const root = useRef(null)

  useSlideAnimation(root, active, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.share-card', { y: 80, opacity: 0, rotateX: 22, duration: 0.9, ease: 'power4.out' })
      .from('.share-photo', { scale: 0.7, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }, '-=0.4')
      .from('.share-row', { opacity: 0, x: -24, stagger: 0.12, duration: 0.5 }, '-=0.3')
      .from('.share-cta', { opacity: 0, scale: 0.7, duration: 0.6, ease: 'back.out(2)' })

    gsap.to('.share-card', { rotateZ: 1.4, repeat: -1, yoyo: true, duration: 3, ease: 'sine.inOut' })
  })

  const rows = [
    ['Juntos desde', new Date(story.startDate).toLocaleDateString('pt-BR')],
    ['Nossa música', story.song.title],
    ['Motivos pra amar', '∞'],
  ]

  return (
    <div className="slide slide--share" ref={root}>
      <div className="share-card">
        <Photo src={story.summaryPhoto} caption="nós dois" className="share-photo" />
        <p className="share-head">
          {story.you} <span>❤</span> {story.partner}
        </p>
        <div className="share-rows">
          {rows.map(([k, v]) => (
            <div className="share-row" key={k}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </div>
      <button className="share-cta">Compartilhar nossa história ✦</button>
    </div>
  )
}
