import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import Stories from './components/Stories'
import CoverSlide from './slides/CoverSlide'
import TimeTogetherSlide from './slides/TimeTogetherSlide'
import FirstPhotoSlide from './slides/FirstPhotoSlide'
import PhotoTimelineSlide from './slides/PhotoTimelineSlide'
import SongSlide from './slides/SongSlide'
import QuizSlide from './slides/QuizSlide'
import FuturePhotoSlide from './slides/FuturePhotoSlide'
import ReasonsSlide from './slides/ReasonsSlide'
import DeclarationSlide from './slides/DeclarationSlide'
import ShareCardSlide from './slides/ShareCardSlide'
import './App.css'

gsap.registerPlugin(useGSAP, SplitText)

// `duration` = quanto tempo o slide fica na tela antes do auto-avanço (ms).
const slides = [
  { id: 'cover', Component: CoverSlide, duration: 6500 },
  { id: 'time', Component: TimeTogetherSlide, duration: 7000 },
  { id: 'first-photo', Component: FirstPhotoSlide },
  { id: 'gallery', Component: PhotoTimelineSlide, duration: 12000 },
  { id: 'song', Component: SongSlide, duration: 8000 },
  // hold: o tempo só volta a correr depois que ela responder o quiz inteiro;
  // duration vira o tempo de exibição do placar final.
  { id: 'quiz', Component: QuizSlide, hold: true, duration: 6000 },
  { id: 'future', Component: FuturePhotoSlide, duration: 7000 },
  { id: 'reasons', Component: ReasonsSlide, duration: 7500 },
  { id: 'declaration', Component: DeclarationSlide, duration: 10000 },
  { id: 'share', Component: ShareCardSlide, duration: 9000 },
]

export default function App() {
  return (
    <div className="app-frame">
      <Stories slides={slides} />
    </div>
  )
}
