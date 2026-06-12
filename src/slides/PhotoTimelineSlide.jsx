import { useRef } from 'react'
import gsap from 'gsap'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import Photo from '../components/Photo'
import { story } from '../data/story'

const STEP = 1.7
const FADE = 0.6

// Galeria que passa como um filminho, com efeito Ken Burns (zoom/pan lento)
// e crossfade entre as fotos. Repete enquanto o slide estiver visível.
export default function PhotoTimelineSlide({ active }) {
  const root = useRef(null)

  useSlideAnimation(root, active, () => {
    gsap.from('.gal-title', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' })

    const layers = gsap.utils.toArray('.gal-layer')
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.2 })
    layers.forEach((layer, i) => {
      const img = layer.querySelector('.photo')
      const at = i * STEP
      tl.fromTo(layer, { opacity: 0 }, { opacity: 1, duration: FADE, ease: 'power1.out' }, at)
      tl.fromTo(
        img,
        { scale: 1.05, xPercent: -2, yPercent: -2 },
        { scale: 1.22, xPercent: 2, yPercent: 2, duration: STEP + FADE, ease: 'none' },
        at
      )
      tl.to(layer, { opacity: 0, duration: FADE, ease: 'power1.in' }, at + STEP)
    })
  })

  return (
    <div className="slide slide--gallery" ref={root}>
      <div className="gal-stage">
        {story.photos.map((p, i) => (
          <div className="gal-layer" key={i} style={{ zIndex: i }}>
            <Photo src={p.src} caption={p.caption} className="gal-img" />
            <div className="gal-overlay">
              <span className="gal-year">{p.label}</span>
              <span className="gal-cap">{p.caption}</span>
            </div>
          </div>
        ))}
      </div>
      <h2 className="gal-title">Nossos momentos 🎞️</h2>
    </div>
  )
}
