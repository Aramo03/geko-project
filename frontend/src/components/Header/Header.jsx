import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { useUiBlocks } from '../../lib/uiBlocks.jsx'
import { NAV_ITEMS, LANGUAGES, SOCIAL_ICONS, fallbackLogo } from './header.js'
import './header.css'

export default function Header() {
  const { t, i18n } = useTranslation()
  const { channels, socials } = useUiBlocks()
  const { phone, email, logo, buttonLink } = channels
  const language = i18n.resolvedLanguage || 'en'
  const [open, setOpen] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const header = useRef(null)
  const languageButton = useRef(null)
  const menuButton = useRef(null)
  const { pathname } = useLocation()
  const toggle = panel => setOpen(open === panel ? null : panel)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const node = header.current
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--header-height', `${node.offsetHeight}px`)
    })
    observer.observe(node)
    return () => {
      observer.disconnect()
      document.documentElement.style.removeProperty('--header-height')
    }
  }, [])

  useEffect(() => setOpen(null), [pathname])
  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!header.current?.contains(event.target)) setOpen(null)
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      setOpen(null)
      const trigger = open === 'language' ? languageButton : menuButton
      trigger.current?.focus()
    }
    document.addEventListener('focusin', dismiss)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  const nav = NAV_ITEMS.map(({ to, key }) => (
    <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(null)}
      className={to === '/course-category' && pathname.startsWith('/courses/') ? 'current' : undefined}>
      {t(key)}
    </NavLink>
  ))
  const enroll = (
    <Link to={buttonLink} className="btn header-enroll" onClick={() => setOpen(null)}>
      {t('header.enrollNow')} <ArrowUpRight size={19} aria-hidden />
    </Link>
  )
  const channelsBar = (phone || email || socials.length > 0) && (
    <div className="header-channels">
      <div className="wrap">
        {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}><Phone size={14} aria-hidden />{phone}</a>}
        {email && <a href={`mailto:${email}`}><Mail size={15} aria-hidden />{email}</a>}
        <div className="header-social">
          {socials.map(({ name, url }) => {
            const Icon = SOCIAL_ICONS[name]
            return Icon && <a key={name} aria-label={name} href={url} target="_blank" rel="noopener noreferrer"><Icon aria-hidden /></a>
          })}
        </div>
      </div>
    </div>
  )

  return (
    <header className={`header-shell${scrolled ? ' header-shell--scrolled' : ''}`} ref={header}>
      <a className="header-skip btn" href="#content">{t('header.skip')}</a>
      {channelsBar}
      <div className="wrap header-row">
        <Link className="brand-lockup" to="/" onClick={() => setOpen(null)}>
          <img src={logo} alt="" width="54" height="54" onError={fallbackLogo} />
          <span>GEKO<small>Education</small></span>
        </Link>
        <nav className="header-nav" aria-label={t('footer.navigation')}>{nav}</nav>
        <div className="header-locale" onBlur={event => {
          if (open === 'language' && !event.currentTarget.contains(event.relatedTarget)) setOpen(null)
        }}>
          <button ref={languageButton} type="button" aria-label={language.toUpperCase() + ' · ' + t('header.selectLanguage')}
            aria-expanded={open === 'language'} onClick={() => toggle('language')}>
            {language.toUpperCase()} <ChevronDown size={16} aria-hidden />
          </button>
          {open === 'language' && (
            <div className="header-options">
              {LANGUAGES.map(({ code, label, flag }) => (
                <button type="button" key={code} aria-pressed={language === code} onClick={() => {
                  i18n.changeLanguage(code)
                  setOpen(null)
                  languageButton.current?.focus()
                }}>
                  <img src={flag} width="24" height="16" alt="" />
                  <span lang={code === 'am' ? 'hy' : code}>{label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        {enroll}
        <button type="button" ref={menuButton} className="header-burger" aria-label={t('header.toggleMenu')}
          aria-expanded={open === 'menu'} onClick={() => toggle('menu')}>
          {open === 'menu' ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open === 'menu' && (
        <div className="header-drawer">
          <nav className="wrap" aria-label={t('footer.navigation')}>{nav}{enroll}</nav>
          {channelsBar}
        </div>
      )}
    </header>
  )
}
