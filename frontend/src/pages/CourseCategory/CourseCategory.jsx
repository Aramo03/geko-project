import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { api } from '../../api/client.js'
import CategoryCard from '../../components/CategoryCard/CategoryCard.jsx'
import CommentForm from '../../components/CommentForm/CommentForm.jsx'
import CommentList from '../../components/CommentList/CommentList.jsx'
import CourseCard from '../../components/CourseCard/CourseCard.jsx'
import { asList, categoryTitle } from './courseCategory.js'
import './courseCategory.css'

export default function CourseCategory() {
  const { t, i18n } = useTranslation()
  const { id } = useParams()
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState(null)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(false)
    setCategories([])
    setCategory(null)
    setCourses([])

    const request = id
      ? Promise.all([
          api.get(`/api/categories/${id}/`),
          api.get(`/api/courses/${id}/`),
        ]).then(([categoryRes, coursesRes]) => {
          if (cancelled) return
          const list = asList(coursesRes.data)
          if (!list) {
            setError(true)
            return
          }
          setCategory(categoryRes.data)
          setCourses(list)
        })
      : api.get('/api/categories/').then((res) => {
          if (cancelled) return
          const list = asList(res.data)
          if (!list) {
            setError(true)
            return
          }
          setCategories(list)
        })

    request
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id, i18n.language])

  useEffect(() => {
    setRefreshKey(0)
  }, [id])

  const loadedTitle = categoryTitle(category)
  const title = !id || loading || error
    ? t('nav.courses')
    : loadedTitle || t('categories.untitled')

  return (
    <main className="course-category-page">
      <section className="course-category-banner shared-page-banner">
        <div className="course-category-banner__inner">
          <p className="course-category-kicker about-eyebrow-line">{t('categories.kicker')}</p>
          <h1>{title}</h1>
          {!id ? <p className="course-category-lead">{t('categories.lead')}</p> : null}
          <nav className="course-category-breadcrumb" aria-label={t('about.breadcrumb')}>
            <Link to="/">{t('nav.home')}</Link>
            <span aria-hidden="true">/</span>
            {id ? <Link to="/course-category">{t('nav.courses')}</Link> : <span>{t('nav.courses')}</span>}
            {id ? (
              <>
                <span aria-hidden="true">/</span>
                <span>{title}</span>
              </>
            ) : null}
          </nav>
        </div>
      </section>
      <div className="course-category-shell">
        {loading && (
          <p className="course-category-state" role="status">
            {t('common.loading')}
          </p>
        )}
        {error && (
          <p className="course-category-state course-category-state--error" role="alert">
            {t('common.error')}
          </p>
        )}
        {!loading && !error && !id && categories.length === 0 && (
          <p className="course-category-state" role="status">
            {t('common.empty')}
          </p>
        )}
        {!loading && !error && !id && categories.length > 0 && (
          <ul className="category-grid">
            {categories.map((item, index) => (
              <li key={item.id}>
                <CategoryCard
                  category={item}
                  className={index < 3 ? `ui-rise-in-delay-${index + 1}` : ''}
                />
              </li>
            ))}
          </ul>
        )}
        {!loading && !error && id && courses.length === 0 && (
          <p className="course-category-state" role="status">
            {t('common.empty')}
          </p>
        )}
        {!loading && !error && id && courses.length > 0 && (
          <ul className="course-grid">
            {courses.map((course, index) => (
              <li key={course.id}>
                <CourseCard
                  course={course}
                  className={index < 3 ? `ui-rise-in-delay-${index + 1}` : ''}
                />
              </li>
            ))}
          </ul>
        )}
        {!loading && !error && id && (
          <div className="course-category-comments">
            <CommentList category={id} refreshKey={refreshKey} />
            <CommentForm
              category={id}
              onCreated={() => setRefreshKey((key) => key + 1)}
            />
          </div>
        )}
      </div>
    </main>
  )
}
