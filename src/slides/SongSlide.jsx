import { useRef } from 'react'
import gsap from 'gsap'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import Photo from '../components/Photo'
import { story } from '../data/story'

export default function SongSlide({ active }) {
  const root = useRef(null)
  const { song } = story

  useSlideAnimation(root, active, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.song-pre', { opacity: 0, y: 20, duration: 0.5 })
      .from('.vinyl-stage', { scale: 0.3, opacity: 0, duration: 0.9, ease: 'back.out(1.6)' }, '-=0.1')
      .from('.song-title', { opacity: 0, y: 24, duration: 0.6 }, '-=0.3')
      .from('.song-artist', { opacity: 0, y: 18, duration: 0.5 }, '-=0.3')
      .from('.eq-bar', { scaleY: 0, transformOrigin: 'bottom', stagger: 0.06, duration: 0.4, ease: 'back.out(2)' }, '-=0.2')

    // o vinil "pega o giro" como um toca-discos de verdade: acelera e estabiliza
    const spin = gsap.to('.vinyl', { rotation: 360, repeat: -1, duration: 3.2, ease: 'none' })
    spin.timeScale(0)
    gsap.to(spin, { timeScale: 1, duration: 1.6, ease: 'power2.in', delay: 0.5 })

    // anel de luz pulsando no ritmo
    gsap.to('.vinyl-ring', {
      scale: 1.18,
      opacity: 0,
      repeat: -1,
      duration: 1.4,
      ease: 'power1.out',
    })

    // equalizador pulsando
    gsap.to('.eq-bar', {
      scaleY: () => gsap.utils.random(0.3, 1),
      repeat: -1,
      yoyo: true,
      duration: 0.4,
      ease: 'sine.inOut',
      stagger: { each: 0.07, from: 'random' },
    })
  })

  return (
    <div className="slide slide--song" ref={root}>
      <div className="slide-inner">
        <p className="song-pre">A nossa música 🎵</p>
        <div className="vinyl-stage">
          <div className="vinyl-ring" aria-hidden="true" />
          <div className="vinyl">
            <Photo src={song.cover} caption="" className="vinyl-cover" />
            <div className="vinyl-hole" />
          </div>
        </div>
        <h2 className="song-title">{song.title}</h2>
        <p className="song-artist">{song.artist}</p>
        <div className="eq">
          {Array.from({ length: 7 }).map((_, i) => (
            <span className="eq-bar" key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
