import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { FOUR_PATH, NOT_FOUND_LINKS } from './notFound.js'
import './notFound.css'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <main className="not-found wrap section">
      <svg className="not-found__print" viewBox="0 0 552 238" fill="currentColor" aria-hidden="true">
        <path d={FOUR_PATH} />
        <path d={FOUR_PATH} transform="translate(384)" />
        <rect x="182" width="188" height="238" rx="94" />
        <rect x="228" y="42" width="96" height="154" rx="48" fill="var(--color-accent)" />
        <g className="not-found__eye">
          <circle cx="276" cy="119" r="35" fill="var(--color-cta-accent)" />
          <circle cx="276" cy="119" r="24" />
          <circle cx="285" cy="111" r="5" fill="var(--color-surface)" />
        </g>
      </svg>

      <div className="not-found__message">
        <h1 className="headline"><span className="sr-only">404 </span>{t('notFound.title')}</h1>
        <p>{t('notFound.description')}</p>
        <div className="not-found__links">
          <Link to={NOT_FOUND_LINKS.home} className="btn">
            <ArrowLeft aria-hidden="true" size={20} /> {t('notFound.backHome')}
          </Link>
          <Link to={NOT_FOUND_LINKS.courses} className="text-link">
            {t('notFound.exploreCourses')} <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </div>
    </main>
  )
}
