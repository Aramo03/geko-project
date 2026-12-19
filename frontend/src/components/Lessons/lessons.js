import { mediaUrl } from '../../api/client.js'

export function lessonImage(lesson) {
  return mediaUrl(lesson.image || lesson.local_image || lesson.image_url)
}
