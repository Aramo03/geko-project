import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import HeroMedia from '../../components/HeroMedia/HeroMedia.jsx'
import { heroMediaFromPayload } from '../../components/HeroMedia/heroMedia.js'
import { localizedText, payloadOf, useUiBlocks } from '../../lib/uiBlocks.jsx'
import { useCollection } from '../../lib/useCollection.js'
import HomeLegacy from '../../components/HomeLegacy/HomeLegacy.jsx'
import HomePhilosophy from '../../components/HomePhilosophy/HomePhilosophy.jsx'
import PopularCourses from '../../components/PopularCourses/PopularCourses.jsx'
import EventCard from '../../components/EventCard/EventCard.jsx'
import CollectionState from '../../components/CollectionState/CollectionState.jsx'
import Reviews from '../../components/Reviews/Reviews.jsx'
import Lessons from '../../components/Lessons/Lessons.jsx'
import { useApproachingForm } from './home.js'
import './home.css'

const ContactForm = lazy(() => import('../../components/ContactForm/ContactForm.jsx'))

export default function Home() {
  const { t, i18n } = useTranslation()
  const { blocks, loading } = useUiBlocks()
  const hero = payloadOf(blocks, 'hero')
  const localized = (field, key) => localizedText(hero[field], i18n.language) || t(key)
  const title = localized('title', 'home.heroTitle')
  const heroLink = typeof hero.button_link === 'string' && hero.button_link.trim() || '/contacts'
  const media = heroMediaFromPayload(hero)
  const categories = useCollection('/api/categories/')
  const courses = useCollection('/api/popular_courses/')
  const events = useCollection('/api/events/?status=completed')
  const form = useApproachingForm()

  return (
    <main className="home-page">
      <section className="home-hero wrap" aria-labelledby="hero-title">
        <div className="home-hero__copy">
          <p className="home-hero__kicker eyebrow">{localized('kicker', 'home.heroKicker')}</p>
          <h1 className="display" id="hero-title">
            {title === 'GEKO' ? (
              <>
                <span className="sr-only">{title}</span>
                <svg viewBox="0 0 455 116" aria-hidden="true" fill="currentColor">
                  <path d="M114 48v60H92l-2-10c-7 11-20 17-36 17C23 115 1 92 1 58 1 25 25 1 59 1c28 0 49 15 54 40H80c-3-8-11-13-21-13-16 0-26 12-26 30s10 30 27 30c11 0 20-6 22-15H57V48Z"/>
                  <path d="M122 4h91v26h-60v15h55v25h-55v16h61v26h-92Z"/>
                  <path d="M222 4h32v40l37-40h39l-45 46 48 62h-40l-30-41-9 9v32h-32Z"/>
                  <circle cx="392" cy="58" r="57" />
                  <circle cx="392" cy="58" r="27" fill="var(--color-canvas)" />
                  <circle cx="404" cy="51" r="12" />
                </svg>
              </>
            ) : title}
          </h1>
          <p className="home-hero__text">{localized('text', 'home.heroText')}</p>
          <div className="home-hero__actions">
            <Link className="btn" to={heroLink}>{localized('cta', 'home.heroCta')} <ArrowUpRight size={21} aria-hidden /></Link>
            <a className="text-link" href="#paths">{t('home.explore')} <ArrowDown size={18} aria-hidden /></a>
          </div>
        </div>
        <HeroMedia key={media.sources.map(source => source.src).join('|')} {...media} ready={!loading} />
      </section>

      <HomePhilosophy categories={categories} courses={courses} number="01" />
      <PopularCourses courses={courses} />
      <HomeLegacy />
      <Lessons />

      <section className="wrap section home-events" aria-labelledby="home-events-title">
        <div className="section-head">
          <h2 className="headline" id="home-events-title">
            <span className="folio" aria-hidden="true">05</span>{t('events.section.completed')}
          </h2>
          <Link className="text-link" to="/events/completed">{t('nav.events')} <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
        <CollectionState resource={events} />
        <div className="events-grid">
          {events.items.slice(0, 3).map(event => <EventCard key={event.id} event={event} />)}
        </div>
      </section>
      <Reviews />

      <section className="home-contact wrap section" ref={form.ref} id="trial" aria-labelledby="trial-title">
        <div>
          <h2 className="headline" id="trial-title">{t('home.trial')}</h2>
          <p>{t('home.trialLead')}</p>
          <Link className="text-link" to="/contacts">{t('nav.contacts')} <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
        {form.show && (
          <Suspense fallback={<p role="status">{t('common.loading')}</p>}>
            <ContactForm categories={categories.items} categoryError={categories.error} categoryLoading={categories.loading} />
          </Suspense>
        )}
      </section>
    </main>
  )
}
