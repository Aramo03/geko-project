import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import WhyGeko from '../WhyGeko/WhyGeko.jsx'
import { FOUNDERS } from './homeLegacy.js'
import './homeLegacy.css'

export default function HomeLegacy() {
  const { t } = useTranslation()
  return (
    <section className="home-school section" aria-labelledby="home-school-title">
      <div className="wrap">
        <figure>
          <OptimizedImage src={FOUNDERS} alt={t('about.storyImageAlt')} width={1280} height={970} />
          <figcaption className="eyebrow">{t('about.storyImageAlt')}</figcaption>
        </figure>
        <div>
          <div className="section-head">
            <h2 id="home-school-title" className="headline"><span className="folio" aria-hidden="true">03</span>{t('home.school')}</h2>
          </div>
          <p>{t('about.storyText2')}</p>
          <WhyGeko />
          <Link className="text-link" to="/about-us">{t('nav.about')} <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  )
}
