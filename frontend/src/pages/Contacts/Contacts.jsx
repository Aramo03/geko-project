import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useCollection } from '../../lib/useCollection.js'
import { localizedText, useUiBlocks } from '../../lib/uiBlocks.jsx'
import ContactForm from '../../components/ContactForm/ContactForm.jsx'
import { telHref } from './contacts.js'
import './contacts.css'

export default function Contacts() {
  const { t, i18n } = useTranslation()
  const [params] = useSearchParams()
  const { channels, loading, error } = useUiBlocks()
  const { phone, email, map, footerPayload } = channels
  const address = localizedText(footerPayload.address, i18n.language) || t('contacts.addressLine')
  const categories = useCollection('/api/categories/')

  return (
    <main className="contacts-page wrap section">
      <header className="contacts-intro">
        <p className="eyebrow">{t('contacts.kicker')}</p>
        <h1 className="display">{t('contacts.title')}</h1>
      </header>

      <div className="contacts-layout">
        <div className="contacts-aside">
          <p className="contacts-lead">{t('contacts.lead')}</p>
          {loading && <p className="state" role="status">{t('common.loading')}</p>}
          {error && <p className="state" role="alert">{t('common.error')}</p>}
          <div className="contacts-channels">
            {phone && (
              <div className="contacts-channel">
                <h2 className="eyebrow"><Phone size={15} aria-hidden="true" />{t('contacts.phone')}</h2>
                <a href={telHref(phone)}>{phone}</a>
              </div>
            )}
            {email && (
              <div className="contacts-channel">
                <h2 className="eyebrow"><Mail size={15} aria-hidden="true" />{t('contacts.email')}</h2>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            )}
            <div className="contacts-channel">
              <h2 className="eyebrow"><MapPin size={15} aria-hidden="true" />{t('contacts.address')}</h2>
              <p>{address}</p>
              {map && (
                <a className="text-link" href={map} target="_blank" rel="noopener noreferrer">
                  {t('contacts.openMap')} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <ContactForm
          categories={categories.items}
          categoryLoading={categories.loading}
          categoryError={categories.error}
          initialCategory={params.get('category')}
        />
      </div>
    </main>
  )
}
