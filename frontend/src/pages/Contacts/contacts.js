export function telHref(phone) {
  return `tel:${String(phone).replace(/[^\d+]/g, '')}`
}
