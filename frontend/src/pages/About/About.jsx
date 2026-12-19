import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { api } from '../../api/client.js'
import HomePhilosophy from '../../components/HomePhilosophy/HomePhilosophy.jsx'
import OptimizedImage from '../../components/OptimizedMedia/OptimizedImage.jsx'
import TeamMemberCard from '../../components/TeamMemberCard/TeamMemberCard.jsx'
import { ABOUT_VALUES, teamListFromResponse } from './about.js'
import './about.css'

export default function About() {
  const { t, i18n } = useTranslation()
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    setLoading(true)
    setError(false)
    api.get('/api/teams/', { signal })
      .then(({ data }) => {
        if (signal.aborted) return
        const members = teamListFromResponse(data)
        if (members) setTeam(members)
        else setError(true)
      })
      .catch(() => {
        if (!signal.aborted) setError(true)
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [i18n.language])

  return (
    <main className="about-page">
      <section className="wrap about-intro" aria-labelledby="about-title">
        <header>
          <nav className="crumbs" aria-label={t('about.breadcrumb')}>
            <Link to="/">{t('nav.home')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('about.pageTitle')}</span>
          </nav>
          <h1 className="display" id="about-title">{t('about.pageTitle')}</h1>
        </header>

        <figure className="about-founders">
          <OptimizedImage
            src="/images/mer_masin.webp"
            alt={t('about.storyImageAlt')}
            width={1280}
            height={970}
            priority
          />
          <figcaption className="eyebrow" aria-hidden="true">
            {t('about.storyImageAlt')}
            <span />
          </figcaption>
        </figure>

        <div className="about-story">
          <p className="eyebrow">{t('about.storyEyebrow')}</p>
          <h2>{t('about.storyTitle')}</h2>
          <p>{t('about.storyText1')}</p>
          <p>{t('about.storyText2')}</p>
          <Link className="text-link" to="/course-category">
            {t('about.exploreCourses')} <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>

      <HomePhilosophy />

      <section className="section wrap about-values" aria-labelledby="values-title">
        <h2 className="headline" id="values-title">{t('about.valuesTitle')}</h2>
        <ol>
          {ABOUT_VALUES.map((key, index) => (
            <li key={key}>
              <span className="eyebrow" aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{t(`about.values.${key}.title`)}</h3>
                <p>{t(`about.values.${key}.text`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-statement section" aria-labelledby="mission-title">
        <div className="wrap">
          <h2 className="eyebrow" id="mission-title">{t('about.missionTitle')}</h2>
          <blockquote>{t('about.missionText')}</blockquote>
          <h3 className="eyebrow">{t('about.visionTitle')}</h3>
          <p>{t('about.visionText')}</p>
        </div>
      </section>

      <section className="section wrap about-team" aria-labelledby="team-title">
        <header>
          <h2 className="headline" id="team-title">{t('about.team')}</h2>
          <p>{t('about.teamIntro')}</p>
        </header>
        <div aria-busy={loading}>
          {loading && <p className="state" role="status">{t('common.loading')}</p>}
          {!loading && error && <p className="state" role="alert">{t('common.error')}</p>}
          {!loading && !error && team.length === 0 && (
            <p className="state" role="status">{t('about.empty')}</p>
          )}
          {!loading && !error && team.length > 0 && (
            <ul className="about-roster">
              {team.map((member, index) => (
                <li key={member.id}>
                  <TeamMemberCard member={member} index={index} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="about-cta wrap" aria-labelledby="about-cta-title">
        <h2 id="about-cta-title">{t('about.ctaTitle')}</h2>
        <div>
          <Link className="btn" to="/contacts">
            {t('about.contactUs')} <ArrowUpRight aria-hidden="true" size={20} />
          </Link>
          <Link className="text-link" to="/course-category">
            {t('about.exploreCourses')} <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}
