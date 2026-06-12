import { useRef } from 'react'
import gsap from 'gsap'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import Photo from '../components/Photo'
import { story } from '../data/story'

export default function FirstPhotoSlide({ active }) {
  const root = useRef(null)
  const { firstPhoto } = story

  useSlideAnimation(root, active, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.fp-pre', { opacity: 0, y: 20, duration: 0.6 })
      // a foto cai…
      .from('.fp-polaroid', {
        y: -300,
        rotation: -16,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.in',
      })
      // …e a sombra "recebe" o pouso, crescendo junto
      .from('.fp-shadow', { scaleX: 0.3, opacity: 0, duration: 0.9, ease: 'power2.in' }, '<')
      // pousa com balanço pendular até parar
      .to('.fp-polaroid', { rotation: -4, duration: 1.1, ease: 'elastic.out(1.2, 0.32)' })
      .from('.fp-cap', { opacity: 0, duration: 1.4, ease: 'power1.inOut' }, '-=0.8')
      .from('.fp-date', { opacity: 0, y: 12, duration: 0.5 }, '-=0.6')
  })

  return (
    <div className="slide slide--firstphoto" ref={root}>
      <div className="slide-inner">
        <p className="fp-pre">Onde tudo começou</p>
        <div className="fp-stage">
          <div className="fp-polaroid">
            <Photo src={firstPhoto.src} caption={firstPhoto.caption} className="fp-img" />
            <p className="fp-cap">{firstPhoto.caption}</p>
          </div>
          <div className="fp-shadow" aria-hidden="true" />
        </div>
        <p className="fp-date">{firstPhoto.date}</p>
      </div>
    </div>
  )
}
