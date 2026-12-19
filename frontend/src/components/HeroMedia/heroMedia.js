import { mediaUrl } from '../../api/client.js'

export const HERO_POSTER = '/images/mainLoad.webp'
const CLASSROOM = '/images/classroom.webp'
const VIDEO_WEBM = '/videos/main.webm'
const VIDEO_MP4 = '/videos/main2.mp4'

function mediaSrc(value, fallback) {
  const path = typeof value === 'string' ? value.trim() : ''
  if (!path) return fallback
  return path.startsWith('/media/') ? mediaUrl(path) : path
}

export function heroMediaFromPayload(payload) {
  const webm = mediaSrc(payload.video_webm, VIDEO_WEBM)
  const mp4 = mediaSrc(payload.video_mp4, VIDEO_MP4)
  const poster = mediaSrc(payload.poster, HERO_POSTER)
  // The supplied default title card is the last fallback. An actual frame
  // keeps the crop consistent between the classroom film and its still.
  const originalFilm = webm === VIDEO_WEBM && mp4 === VIDEO_MP4
  return {
    poster: originalFilm && poster === HERO_POSTER ? CLASSROOM : poster,
    sources: [
      { src: webm, type: 'video/webm' },
      { src: mp4, type: 'video/mp4' },
    ],
  }
}

export const motionQuery = '(prefers-reduced-motion: reduce), (max-width: 760px)'

export function canAutoplay() {
  const network = navigator.connection
  return !window.matchMedia(motionQuery).matches && !network?.saveData &&
    !['slow-2g', '2g'].includes(network?.effectiveType)
}
