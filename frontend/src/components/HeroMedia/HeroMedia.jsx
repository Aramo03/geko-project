import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { HERO_POSTER, canAutoplay, motionQuery } from './heroMedia.js'
import './heroMedia.css'

export default function HeroMedia({ poster, sources, ready }) {
  const { t } = useTranslation()
  const frame = useRef(null)
  const video = useRef(null)
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(canAutoplay)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const media = matchMedia(motionQuery)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    const update = () => { if (!canAutoplay()) setEnabled(false) }
    media.addEventListener('change', update)
    navigator.connection?.addEventListener('change', update)
    observer.observe(frame.current)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', update)
      navigator.connection?.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (enabled && visible && ready) setStarted(true)
  }, [enabled, visible, ready])

  useEffect(() => {
    const element = video.current
    if (!element) return
    if (enabled && visible) {
      element.play().catch(error => {
        if (error.name !== 'AbortError') setEnabled(false)
      })
    } else {
      element.pause()
    }
  }, [enabled, started, visible])

  return (
    <div className="hero-media" ref={frame}>
      <div className="hero-media__frame">
        <img src={poster} alt="" fetchPriority="high" width="1280" height="720"
          onError={({ currentTarget }) => {
            if (currentTarget.getAttribute('src') !== HERO_POSTER) currentTarget.src = HERO_POSTER
          }} />
        {started && !failed && (
          <video ref={video} muted loop playsInline preload="none" aria-hidden="true"
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onError={event => { if (event.target === event.currentTarget) setFailed(true) }}>
            {sources.map((source, index) => (
              <source key={source.type} {...source}
                onError={() => { if (index === sources.length - 1) setFailed(true) }} />
            ))}
          </video>
        )}
      </div>
      {!failed && (
        <button className="hero-media__toggle" type="button" disabled={!ready} onClick={() => setEnabled(!playing)}
          aria-label={t(playing ? 'home.pause' : 'home.play')}>
          {playing ? <Pause fill="currentColor" size={19} aria-hidden /> : <Play fill="currentColor" size={19} aria-hidden />}
        </button>
      )}
      <svg className="hero-media__stamp" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path fill="currentColor" d="M60 0l9 14L83 4l3 17 17-4-4 17 17 3-10 14 14 9-14 9 10 14-17 3 4 17-17-4-3 17-14-10-9 14-9-14-14 10-3-17-17 4 4-17-17-3 10-14L0 60l14-9L4 37l17-3-4-17 17 4 3-17 14 10Z"/>
        <path stroke="var(--color-brand)" strokeWidth="5.8" strokeLinecap="round"
          d="M93 46C78 14 28 25 28 59c0 37 57 45 59 5 2-26-36-35-43-9-5 20 23 26 27 11 2-9-9-13-12-6"/>
      </svg>
    </div>
  )
}
