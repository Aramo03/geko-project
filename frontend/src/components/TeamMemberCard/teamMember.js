import { mediaUrl } from '../../api/client.js'

export function getTeamTranslation(translations, language) {
  if (!Array.isArray(translations)) return null
  const code = (language || 'en').split('-')[0]
  return translations.find((item) => item?.language === code) || translations[0]
}

export function getTeamImage(member) {
  return mediaUrl(member.local_image || member.image_url)
}

export function memberInitials(name) {
  const words = name?.trim().split(/\s+/)
  if (!words?.[0]) return ''
  return (words[0][0] + (words.length > 1 ? words.at(-1)[0] : '')).toUpperCase()
}
