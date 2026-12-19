import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRecord } from '../../lib/useCollection.js'
import CommentForm from '../../components/CommentForm/CommentForm.jsx'
import CommentList from '../../components/CommentList/CommentList.jsx'
import CourseCover from '../../components/CourseCover/CourseCover.jsx'
import { courseDescription, courseTitle } from '../../components/CourseCard/courseCard.js'
import { categoryLabel } from '../../components/CategoryCard/categoryCard.js'
import { enrollmentPath } from './courseDetails.js'
import './courseDetails.css'

export default function CourseDetails() {
  const { t } = useTranslation()
  const { id } = useParams()
  const { item: course, loading, error, retry } = useRecord(`/api/popular_courses/${encodeURIComponent(id)}/`)
  const [refreshKey, setRefreshKey] = useState(0)

  const title = courseTitle(course) || t('course.untitled')
  const description = courseDescription(course)
  const categoryId = course?.category?.id

  return (
    <main className="wrap section course-detail-page">
      <nav className="crumbs" aria-label={t('about.breadcrumb')}>
        <Link to="/">{t('nav.home')}</Link>
        <span aria-hidden="true">/</span>
        <Link to="/course-category">{t('nav.courses')}</Link>
        {categoryId && (
          <>
            <span aria-hidden="true">/</span>
            <Link to={`/course-category/${categoryId}`}>
              {categoryLabel(course.category) || t('categories.untitled')}
            </Link>
          </>
        )}
        {course && <><span aria-hidden="true">/</span><span>{title}</span></>}
      </nav>

      {loading && <p className="state" role="status">{t('common.loading')}</p>}
      {error && (
        <>
          <h1 className="display">{t('nav.courses')}</h1>
          <p className="state" role="alert">
            {t('common.error')}
            <button className="text-link" type="button" onClick={retry}>{t('common.retry')}</button>
          </p>
        </>
      )}

      {course && (
        <>
          <header className="course-detail-hero">
            <div className="course-detail-copy">
              <p className="eyebrow">{t('course.kicker')}</p>
              <h1 className="display">{title}</h1>
              <div className="course-detail-actions">
                <Link className="btn btn--lime" to={enrollmentPath(course)}>
                  {t('header.enrollNow')}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
                <a className="text-link" href="#course-comments">
                  {t('comments.title')}
                  <ArrowDown size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
            <CourseCover course={course} alt={title} priority />
          </header>
          {description && <p className="course-detail-lead">{description}</p>}
          <div id="course-comments" className="discussion" key={id} tabIndex={-1}>
            <CommentList popularCourse={id} refreshKey={refreshKey} />
            <CommentForm popularCourse={id} onCreated={() => setRefreshKey(key => key + 1)} />
          </div>
        </>
      )}
    </main>
  )
}
