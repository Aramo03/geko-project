export function starsFor(value) {
  return Math.min(5, Math.max(0, Math.round(Number(value) || 0)))
}
