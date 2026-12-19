import { formatDate } from '../../lib/dates.js'
import { mediaUrl } from '../../api/client.js'

export function resolveImage(url) {
  return mediaUrl(url)
}

export function eventCover(event) {
  return resolveImage(event?.local_image || event?.image_url || event?.gallery?.[0]?.image)
}

export function eventDate(iso, language) {
  if (!iso) return null
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso}T00:00:00` : iso)
  if (Number.isNaN(date.getTime())) return null
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: formatDate(date, language, { month: 'short', year: 'numeric' }),
    full: formatDate(date, language, { day: 'numeric', month: 'long', year: 'numeric' }),
  }
}
