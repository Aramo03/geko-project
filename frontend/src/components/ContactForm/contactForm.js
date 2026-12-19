import { pickTranslation } from '../../api/client.js'

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const CONTACT_FIELDS = [
  { name: 'full_name', label: 'fullName', type: 'text', autoComplete: 'name', maxLength: 255, required: true },
  { name: 'email', label: 'email', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
  { name: 'whatsapp', label: 'whatsapp', type: 'tel', autoComplete: 'tel', maxLength: 50 },
  { name: 'country', label: 'country', type: 'text', autoComplete: 'country-name', maxLength: 100 },
]

export function categoryOptions(categories) {
  return categories.map((item) => ({
    id: String(item.id),
    label: pickTranslation(item.translations)?.text || `#${item.id}`,
  }))
}

export function contactPayload(data) {
  const payload = {
    full_name: data.full_name,
    email: data.email,
    whatsapp: data.whatsapp || '',
    country: data.country || '',
    message: data.message,
  }
  if (data.category) {
    payload.category = Number(data.category)
  }
  return payload
}
