import { mediaUrl, pickTranslation } from '../../api/client.js'

export function categoryLabel(category) {
  return pickTranslation(category?.translations)?.text || ''
}

export function categoryImage(category) {
  return mediaUrl(category?.local_image || category?.image_url)
}
