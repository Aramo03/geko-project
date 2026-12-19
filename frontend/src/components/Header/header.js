import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

export const SOCIAL_ICONS = { Facebook: FaFacebookF, Instagram: FaInstagram, LinkedIn: FaLinkedinIn }

export const NAV_ITEMS = [
  { to: '/', key: 'nav.home' },
  { to: '/about-us', key: 'nav.about' },
  { to: '/course-category', key: 'nav.courses' },
  { to: '/events', key: 'nav.events' },
  { to: '/contacts', key: 'nav.contacts' },
]

export const LANGUAGES = [
  { code: 'am', label: 'Հայերեն', flag: '/images/flags/Armenia-flag.webp' },
  { code: 'en', label: 'English', flag: '/images/flags/USA-flag.webp' },
  { code: 'ru', label: 'Русский', flag: '/images/flags/Russia-flag.webp' },
]

export function fallbackLogo({ currentTarget }) {
  if (currentTarget.getAttribute('src') !== '/images/logo.webp') currentTarget.src = '/images/logo.webp'
}
