import { useRef } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import Hearts from '../components/Hearts'
import { story } from '../data/story'

export default function DeclarationSlide({ active }) {
  const root = useRef(null)

  useSlideAnimation(root, active, () => {
    const msg = SplitText.create('.dec-msg', { type: 'words' })

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
    tl.from(msg.words, {
      opacity: 0,
      y: 14,
      filter: 'blur(6px)',
      stagger: 0.085,
      duration: 0.7,
    })
      .from('.dec-sign', { opacity: 0, x: -16, duration: 0.9, ease: 'power3.out' }, '-=0.2')
      .from(
        '.dec-happy',
        { scale: 0.7, opacity: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' },
        '-=0.3'
      )

    gsap.to('.dec-happy', {
      scale: 1.04,
      repeat: -1,
      yoyo: true,
      duration: 1.2,
      ease: 'sine.inOut',
      delay: 1.2,
    })
  })

  return (
    <div className="slide slide--declaration" ref={root}>
      <Hearts active={active} mode="rain" count={18} />
      <div className="slide-inner">
        <p className="dec-msg">{story.finalMessage}</p>
        <p className="dec-sign">— {story.you}</p>
        <p className="dec-happy">Feliz Dia dos Namorados 💕</p>
      </div>
    </div>
  )
}
