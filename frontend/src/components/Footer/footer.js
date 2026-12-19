export const SCHOOL_URL = 'https://gekoeducation.com/'

export function returnToTop() {
  document.querySelector('.header-row .brand-lockup')?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
