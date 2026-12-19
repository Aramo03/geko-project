import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { pickTranslation } from '../../api/client.js'
import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import { eventCover, eventDate } from './eventCard.js'
import './eventCard.css'

export default function EventCard({ event }) {
  const { t, i18n } = useTranslation()
  const tr = pickTranslation(event.translations)
  const title = tr?.title || t('events.untitled')
  const date = eventDate(event.date, i18n.language)
  const cover = eventCover(event)

  return (
    <article className="event-card">
      <Link to={`/events/${event.status}/${event.id}`} className="event-card__link">
        {date ? (
          <time dateTime={event.date} className="event-card__date">
            <strong>{date.day}</strong>
            <span className="eyebrow">{date.month}</span>
          </time>
        ) : (
          <CalendarDays className="event-card__calendar" strokeWidth={1.25} aria-hidden="true" />
        )}
        <div className="event-card__media" aria-hidden="true">
          <span>{title[0]}</span>
          {cover && <OptimizedImage className="event-card__image" src={cover} alt="" />}
        </div>
        <div className="event-card__body">
          <h3 className="event-card__title">{title}</h3>
          {tr?.description && <p className="event-card__text">{tr.description}</p>}
        </div>
        <span className="event-card__btn">
          {t('events.more')} <ArrowUpRight aria-hidden="true" />
        </span>
      </Link>
    </article>
  )
}
