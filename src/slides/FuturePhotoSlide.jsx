import { useRef } from 'react'
import gsap from 'gsap'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import Photo from '../components/Photo'
import { story } from '../data/story'

export default function FuturePhotoSlide({ active }) {
  const root = useRef(null)
  const { futurePhoto } = story

  useSlideAnimation(root, active, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.future-pre', { opacity: 0, y: 20, duration: 0.6 })
      .from('.future-frame', {
        y: -220,
        rotation: -10,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      })
      .to('.future-frame', { rotation: 3, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, '-=0.2')
      .from('.future-cap', { opacity: 0, y: 16, duration: 0.5 }, '-=0.2')
      .from('.future-dream', { opacity: 0, y: 14, duration: 0.6 }, '-=0.2')
      .fromTo(
        '.future-spark',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.08, duration: 0.4, ease: 'back.out(3)' },
        '-=0.4'
      )

    // brilho varrendo a moldura, como uma foto "revelando"
    gsap.fromTo(
      '.future-shimmer',
      { xPercent: -140 },
      { xPercent: 140, repeat: -1, duration: 2.6, ease: 'power1.inOut', repeatDelay: 0.6 }
    )

    // brilhos cintilando
    gsap.to('.future-spark', {
      scale: 0.4,
      opacity: 0.35,
      repeat: -1,
      yoyo: true,
      duration: 0.9,
      ease: 'sine.inOut',
      stagger: { each: 0.2, from: 'random' },
    })
  })

  return (
    <div className="slide slide--future" ref={root}>
      <div className="slide-inner">
        <p className="future-pre">Uma foto que ainda vamos tirar ✨</p>

        <div className="future-frame">
          <div className="future-photo-area">
            <Photo
              src={futurePhoto.src}
              caption={futurePhoto.caption}
              icon="✨"
              className="future-img"
            />
            <div className="future-shimmer" />
          </div>
          <p className="future-cap">{futurePhoto.caption}</p>

          <div className="future-sparks" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <span className={`future-spark future-spark--${i + 1}`} key={i}>
                ✦
              </span>
            ))}
          </div>
        </div>

        <p className="future-dream">{futurePhoto.dream}</p>
      </div>
    </div>
  )
}
