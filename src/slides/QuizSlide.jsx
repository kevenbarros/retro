import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useSlideAnimation } from '../hooks/useSlideAnimation'
import { story } from '../data/story'

const NEXT_DELAY = 1.4 // segundos vendo o resultado antes da próxima pergunta

// Quiz do casal. O tempo do story fica congelado (hold) até a última
// resposta — aí chamamos release() e a retrospectiva segue.
export default function QuizSlide({ active, release }) {
  const root = useRef(null)
  const delayRef = useRef(null)
  const [qIndex, setQIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const total = story.quiz.length
  const done = qIndex >= total
  const q = story.quiz[Math.min(qIndex, total - 1)]

  // Recomeça o quiz sempre que o slide sai de cena (e cancela qualquer
  // feedback pendente, senão ele avançaria a pergunta com o slide fechado)
  useEffect(() => {
    if (!active) {
      delayRef.current?.kill()
      delayRef.current = null
      setQIndex(0)
      setPicked(null)
      setScore(0)
    }
    return () => delayRef.current?.kill()
  }, [active])

  useSlideAnimation(root, active, () => {
    gsap.from('.quiz-head', { opacity: 0, y: 22, duration: 0.6, ease: 'power3.out' })
  })

  // Entrada de cada pergunta (e do placar final).
  // fromTo com início E fim explícitos: garante que tudo termina visível,
  // mesmo se a animação anterior for interrompida no meio.
  useGSAP(
    () => {
      if (!active) return
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      if (done) {
        tl.fromTo(
          '.quiz-result',
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.8)' }
        ).fromTo(
          '.quiz-result-sub',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )
      } else {
        tl.fromTo(
          '.quiz-question',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6 }
        ).fromTo(
          '.quiz-opt',
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.5,
            // limpa os estilos inline no fim p/ as classes de feedback
            // (is-correct, is-wrong…) renderizarem sem interferência
            clearProps: 'all',
          },
          '-=0.2'
        )
      }
    },
    { scope: root, dependencies: [active, qIndex, done] }
  )

  const pick = (i, e) => {
    e.stopPropagation()
    if (picked !== null) return
    setPicked(i)

    const correct = i === q.answer
    if (correct) setScore((s) => s + 1)
    const el = e.currentTarget

    if (correct) {
      gsap.fromTo(el, { scale: 1 }, { scale: 1.06, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' })
    } else {
      gsap.fromTo(el, { x: 0 }, { x: 8, duration: 0.07, repeat: 5, yoyo: true, ease: 'none', clearProps: 'x' })
    }

    delayRef.current = gsap.delayedCall(NEXT_DELAY, () => {
      delayRef.current = null
      setPicked(null)
      const nextIndex = qIndex + 1
      setQIndex(nextIndex)
      if (nextIndex >= total) release()
    })
  }

  return (
    <div className="slide slide--quiz" ref={root}>
      <div className="slide-inner">
        <h2 className="quiz-head">O quanto você lembra de nós? 💭</h2>

        {done ? (
          <div className="quiz-final">
            <div className="quiz-result">
              {score}/{total}
            </div>
            <p className="quiz-result-sub">
              {score === total
                ? 'Perfeito! Você lembra de tudo 🥹'
                : score >= total / 2
                  ? 'Quase tudo! Eu te dou uma cola depois 😘'
                  : 'Tudo bem… a gente cria memórias novas 💞'}
            </p>
          </div>
        ) : (
          <div className="quiz-box" key={qIndex}>
            <p className="quiz-step">
              pergunta {qIndex + 1} de {total}
            </p>
            <p className="quiz-question">{q.question}</p>
            <div className="quiz-opts">
              {q.options.map((opt, i) => {
                let cls = 'quiz-opt'
                if (picked !== null) {
                  if (i === q.answer) cls += ' is-correct'
                  else if (i === picked) cls += ' is-wrong'
                  else cls += ' is-dim'
                }
                return (
                  <button
                    type="button"
                    className={cls}
                    key={opt}
                    onPointerDown={(e) => e.stopPropagation()}
                    onPointerUp={(e) => e.stopPropagation()}
                    onClick={(e) => pick(i, e)}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
