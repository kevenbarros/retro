import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import Hearts from '../components/Hearts'
import { story } from '../data/story'

export default function CoverSlide({ active }) {
  const root = useRef(null)

  useSlideAnimation(root, active, () => {
    const you = SplitText.create('.cover-you', { type: 'chars' })
    const partner = SplitText.create('.cover-partner', { type: 'chars' })

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from('.cover-label', {
      opacity: 0,
      letterSpacing: '14px',
      duration: 1.1,
      ease: 'power2.out',
    })
      .from(
        you.chars,
        { opacity: 0, y: 26, filter: 'blur(8px)', stagger: 0.05, duration: 0.8 },
        '-=0.6'
      )
      .from(
        '.cover-heart',
        { scale: 0, opacity: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' },
        '-=0.35'
      )
      .from(
        partner.chars,
        { opacity: 0, y: -26, filter: 'blur(8px)', stagger: 0.05, duration: 0.8 },
        '-=0.7'
      )
      .from('.cover-rule', { scaleX: 0, duration: 0.7, ease: 'power2.inOut' }, '-=0.3')
      .from('.cover-sub', { opacity: 0, y: 14, duration: 0.6 }, '-=0.4')

    // batida dupla, como um coração de verdade: tum-tum… pausa…
    gsap
      .timeline({ repeat: -1, repeatDelay: 0.7, delay: 1.6 })
      .to('.cover-heart', { scale: 1.16, duration: 0.12, ease: 'power2.out' })
      .to('.cover-heart', { scale: 1, duration: 0.14, ease: 'power2.in' })
      .to('.cover-heart', { scale: 1.12, duration: 0.12, ease: 'power2.out' })
      .to('.cover-heart', { scale: 1, duration: 0.22, ease: 'power2.in' })
  })

  return (
    <div className="slide slide--cover" ref={root}>
      <Hearts active={active} mode="float" count={14} />
      <div className="slide-inner">
        <p className="cover-label">Nossa Retrospectiva · {story.year}</p>
        <div className="cover-names">
          <span className="cover-you">{story.you}</span>
          <span className="cover-heart">❤</span>
          <span className="cover-partner">{story.partner}</span>
        </div>
        <div className="cover-rule" />
        <p className="cover-sub">a nossa história até aqui</p>
      </div>
    </div>
  )
}
