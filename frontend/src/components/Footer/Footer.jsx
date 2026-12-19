import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { localizedText, useUiBlocks } from '../../lib/uiBlocks.jsx'
import { NAV_ITEMS, SOCIAL_ICONS, fallbackLogo } from '../Header/header.js'
import { SCHOOL_URL, returnToTop } from './footer.js'
import './footer.css'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const { channels, socials } = useUiBlocks()
  const { phone, email, map, logo, footerPayload } = channels
  const address = localizedText(footerPayload.address, i18n.language) || t('contacts.addressLine')
  const description = localizedText(footerPayload.description, i18n.language) || t('footer.description')

  return (
    <footer className="footer-shell">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand-lockup" to="/">
              <img src={logo} alt="" width="54" height="54" loading="lazy" onError={fallbackLogo} />
              <span>GEKO<small>Education</small></span>
            </Link>
            <p>{description}</p>
            {socials.length > 0 && <div className="footer-social">
              {socials.map(({ name, url }) => {
                const Icon = SOCIAL_ICONS[name]
                return Icon && <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon aria-hidden /></a>
              })}
            </div>}
          </div>
          <nav aria-label={t('footer.quickLinks')}>
            <h2 className="eyebrow">{t('footer.navigation')}</h2>
            {NAV_ITEMS.map(({ key, to }) => <Link key={key} to={to}>{t(key)}</Link>)}
          </nav>
          <div>
            <h2 className="eyebrow">{t('footer.contactInfo')}</h2>
            <p className="footer-contact"><MapPin size={18} aria-hidden /> <span>{address}</span></p>
            {phone && <a className="footer-contact" href={`tel:${phone.replace(/[^\d+]/g, '')}`}><Phone size={18} aria-hidden /> {phone}</a>}
            {email && <a className="footer-contact" href={`mailto:${email}`}><Mail size={18} aria-hidden /> {email}</a>}
            {map && <a href={map} target="_blank" rel="noopener noreferrer">{t('contacts.openMap')} <ArrowUpRight size={17} aria-hidden /></a>}
          </div>
        </div>
        <div className="footer-base">
          <p>{t('footer.copyright')}</p>
          <a href={SCHOOL_URL} target="_blank" rel="noopener noreferrer">gekoeducation.com <ArrowUpRight size={15} aria-hidden /></a>
          <button type="button" onClick={returnToTop} aria-label={t('footer.top')}><ArrowUp aria-hidden /></button>
        </div>
      </div>
    </footer>
  )
}
