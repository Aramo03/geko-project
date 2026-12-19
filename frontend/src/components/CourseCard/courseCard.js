import { mediaUrl, pickTranslation } from '../../api/client.js'

export function courseTitle(course) {
  return pickTranslation(course?.translations)?.title || ''
}

export function courseDescription(course) {
  const translation = pickTranslation(course?.translations)
  return translation?.description || translation?.desc || ''
}

export function courseImage(course) {
  return mediaUrl(course?.local_image || course?.image_url)
}
