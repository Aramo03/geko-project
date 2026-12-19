import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { api } from '../../api/client.js'
import EventCard from '../../components/EventCard/EventCard.jsx'
import EventDetails from '../../components/EventDetails/EventDetails.jsx'
import {
  DEFAULT_TAB,
  TABS,
  emptyEventsByStatus,
  fetchEventsByStatus,
  isEventsTab,
} from './events.js'
import './events.css'

export default function Events() {
  const { t, i18n } = useTranslation()
  const { tab, id } = useParams()
  const [events, setEvents] = useState(emptyEventsByStatus)
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)
  const showList = !id && isEventsTab(tab)

  useEffect(() => {
    if (!showList) return
    let cancelled = false
    setStatus('loading')
    fetchEventsByStatus(api)
      .then((grouped) => {
        if (cancelled) return
        if (grouped) setEvents(grouped)
        setStatus(grouped ? 'ready' : 'error')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [i18n.language, showList, attempt])

  if (!isEventsTab(tab)) {
    return <Navigate to={`/events/${DEFAULT_TAB}`} replace />
  }

  if (id) return <EventDetails />

  const list = events[tab]
  const ready = status === 'ready'

  return (
    <main className="events-page wrap section">
      <header className="events-hero">
        <nav className="crumbs" aria-label={t('about.breadcrumb')}>
          <Link to="/">{t('nav.home')}</Link>
          <span aria-hidden="true">/</span>
          <span>{t('events.title')}</span>
        </nav>
        <h1 className="display">{t(`events.hero.${tab}`)}</h1>
      </header>

      <nav className="events-tabs" aria-label={t('events.title')}>
        {TABS.map((key) => {
          const count = events[key].length
          const active = key === tab
          const enabled = ready && count > 0
          const Tab = enabled ? Link : 'span'
          return (
            <Tab
              key={key}
              className="events-tab"
              to={enabled ? `/events/${key}` : undefined}
              role={enabled ? undefined : 'link'}
              aria-current={active ? 'page' : undefined}
              aria-disabled={enabled ? undefined : true}
            >
              {t(`events.${key}`)}
              <span className="folio">{ready ? String(count).padStart(2, '0') : '–'}</span>
            </Tab>
          )
        })}
      </nav>

      {status === 'loading' && <p className="state" role="status">{t('common.loading')}</p>}
      {status === 'error' && (
        <div className="state" role="alert">
          <p>{t('common.error')}</p>
          <button className="text-link" type="button" onClick={() => setAttempt((n) => n + 1)}>
            {t('common.retry')}
          </button>
        </div>
      )}
      {ready && list.length === 0 && <p className="state" role="status">{t('common.empty')}</p>}
      {ready && list.length > 0 && (
        <section aria-labelledby="events-heading">
          <h2 id="events-heading" className="eyebrow">{t(`events.section.${tab}`)}</h2>
          <div className="events-grid">
            {list.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
        </section>
      )}
    </main>
  )
}
