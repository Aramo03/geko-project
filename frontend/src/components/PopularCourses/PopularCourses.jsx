import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import CollectionState from '../CollectionState/CollectionState.jsx'
import CourseCard from '../CourseCard/CourseCard.jsx'
import { PREVIEW_LIMIT } from './popularCourses.js'
import './popularCourses.css'

export default function PopularCourses({ courses }) {
  const { t } = useTranslation()
  return (
    <section className="popular-courses wrap section" aria-labelledby="popular-title">
      <div className="section-head">
        <h2 className="headline" id="popular-title"><span className="folio" aria-hidden="true">02</span>{t('home.popular')}</h2>
        <Link className="text-link" to="/course-category">{t('categories.viewAll')} <ArrowUpRight size={19} aria-hidden /></Link>
      </div>
      <CollectionState resource={courses} empty="home.noCourses" />
      {courses.items.length > 0 && (
        <ul className="course-grid">
          {courses.items.slice(0, PREVIEW_LIMIT).map(course => <li key={course.id}><CourseCard course={course} /></li>)}
        </ul>
      )}
    </section>
  )
}
