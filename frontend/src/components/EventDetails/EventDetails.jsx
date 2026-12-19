import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import { pickTranslation } from '../../api/client.js'
import { useRecord } from '../../lib/useCollection.js'
import { eventCover, eventDate, resolveImage } from '../EventCard/eventCard.js'
import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import { galleryImages, nextIndex } from './eventDetails.js'
import './eventDetails.css'

export default function EventDetails() {
  const { t, i18n } = useTranslation()
  const { tab, id } = useParams()
  const { item: event, loading, retry } = useRecord(`/api/events/${encodeURIComponent(id)}/`)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    setSlide(0)
  }, [id, i18n.language])

  const backTo = `/events/${tab}`
  const back = (
    <Link to={backTo} className="text-link event-details__back">
      <ArrowLeft size={18} aria-hidden="true" /> {t('events.back')}
    </Link>
  )

  if (!event) {
    return (
      <main className="event-details wrap section">
        {back}
        <h1 className="headline">{t('events.title')}</h1>
        {loading ? (
          <p className="state" role="status">{t('common.loading')}</p>
        ) : (
          <div className="state" role="alert">
            <p>{t('common.error')}</p>
            <button className="text-link" type="button" onClick={retry}>
              {t('common.retry')}
            </button>
          </div>
        )}
      </main>
    )
  }

  const tr = pickTranslation(event.translations)
  const title = tr?.title || t('events.untitled')
  const date = eventDate(event.date, i18n.language)
  const images = galleryImages(event, resolveImage, eventCover(event))
  const photoLabel = t('events.photo', { title, index: slide + 1, count: images.length })
  const changeSlide = (step) => setSlide((index) => nextIndex(index, images.length, step))

  function onGalleryKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    changeSlide(event.key === 'ArrowRight' ? 1 : -1)
  }

  return (
    <main className="event-details wrap section">
      <header className="event-details__hero">
        <nav className="crumbs" aria-label={t('about.breadcrumb')}>
          <Link to="/">{t('nav.home')}</Link>
          <span aria-hidden="true">/</span>
          <Link to={backTo}>{t('events.title')}</Link>
          <span aria-hidden="true">/</span>
          <span>{t(`events.${event.status || tab}`)}</span>
        </nav>
        <h1 className="display">{title}</h1>
        {date && (
          <time className="event-details__date" dateTime={event.date}>
            <CalendarDays size={20} aria-hidden="true" />
            {date.full}
          </time>
        )}
      </header>

      <div className="event-details__content">
        {images.length > 0 && (
          <figure className="event-details__gallery" aria-label={t('events.gallery')} onKeyDown={onGalleryKey}>
            <div className="event-details__frame">
              <OptimizedImage
                key={images[slide]}
                src={images[slide]}
                alt={photoLabel}
                priority
              />
            </div>
            {images.length > 1 && (
              <figcaption className="event-details__controls">
                <span className="event-details__counter eyebrow" aria-live="polite" aria-atomic="true">
                  <span aria-hidden="true">{slide + 1} / {images.length}</span>
                  <span className="sr-only">{photoLabel}</span>
                </span>
                <button
                  type="button"
                  className="event-details__arrow event-details__arrow--prev"
                  aria-label={t('events.prev')}
                  onClick={() => changeSlide(-1)}
                >
                  <ArrowLeft aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="event-details__arrow event-details__arrow--next"
                  aria-label={t('events.next')}
                  onClick={() => changeSlide(1)}
                >
                  <ArrowRight aria-hidden="true" />
                </button>
              </figcaption>
            )}
          </figure>
        )}

        <div className="event-details__copy">
          {tr?.description && (
            <>
              <h2 className="event-details__subtitle">{t('events.description')}</h2>
              <p className="event-details__text">{tr.description}</p>
            </>
          )}
          <Link to="/contacts" className="btn event-details__signup">
            {t(event.status === 'completed' ? 'contacts.title' : 'events.signUp')}
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
      {back}
    </main>
  )
}
