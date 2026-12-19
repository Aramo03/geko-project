import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import CourseCover from '../CourseCover/CourseCover.jsx'
import { categoryLabel } from '../CategoryCard/categoryCard.js'
import { courseDescription, courseTitle } from './courseCard.js'
import './courseCard.css'

export default function CourseCard({ course, priority = false }) {
  const { t } = useTranslation()
  const title = courseTitle(course) || t('course.untitled')
  const description = courseDescription(course)
  const category = categoryLabel(course.category)

  return (
    <article className="course-card">
      <Link to={`/courses/${course.id}`} className="course-card__link">
        <CourseCover course={course} priority={priority} />
        <div className="course-card__body">
          {category && <p className="eyebrow">{category}</p>}
          <h3>{title}</h3>
          {description && <p className="course-card__desc">{description}</p>}
          <span className="course-card__more">
            {t('course.learnMore')}
            <ArrowUpRight size={22} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
