export const ABOUT_VALUES = ['teachers', 'learning', 'programs']

export function teamListFromResponse(data) {
  const list = Array.isArray(data) ? data : data?.results
  if (!Array.isArray(list) || list.some((member) => member?.id == null)) return null
  return [...list].sort((a, b) => {
    const left = a.order ?? Number.MAX_SAFE_INTEGER
    const right = b.order ?? Number.MAX_SAFE_INTEGER
    return left - right || a.id - b.id
  })
}
