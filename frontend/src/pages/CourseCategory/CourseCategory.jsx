import { useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { useCollection, useRecord } from '../../lib/useCollection.js'
import CategoryCard from '../../components/CategoryCard/CategoryCard.jsx'
import { categoryLabel } from '../../components/CategoryCard/categoryCard.js'
import CommentForm from '../../components/CommentForm/CommentForm.jsx'
import CommentList from '../../components/CommentList/CommentList.jsx'
import CourseCard from '../../components/CourseCard/CourseCard.jsx'
import { catalogPage, catalogParams } from './courseCategory.js'
import './courseCategory.css'

export default function CourseCategory() {
  const { t } = useTranslation()
  const { id } = useParams()
  const [params, setParams] = useSearchParams()
  const [refreshKey, setRefreshKey] = useState(0)
  const results = useRef(null)
  const categories = useCollection('/api/categories/')
  const category = useRecord(id ? `/api/categories/${encodeURIComponent(id)}/` : null)
  const catalog = useCollection(id ? `/api/courses/${encodeURIComponent(id)}/` : '/api/popular_courses/')
  const listView = params.get('view') === 'list'
  const { page, pageCount, offset, courses, numbers } = catalogPage(catalog.items, params.get('page'))
  const title = category.item
    ? categoryLabel(category.item) || t('categories.untitled')
    : t('nav.courses')

  function changePage(number) {
    if (number === page) return
    setParams(catalogParams(params, number, listView))
    results.current.focus({ preventScroll: true })
    results.current.scrollIntoView({ block: 'start' })
  }

  function changeView(list) {
    setParams(catalogParams(params, page, list), { replace: true })
  }

  function retry() {
    for (const request of [categories, category, catalog]) {
      if (request.error) request.retry()
    }
  }

  return (
    <main className="wrap section course-category-page">
      <nav className="crumbs" aria-label={t('about.breadcrumb')}>
        <Link to="/">{t('nav.home')}</Link>
        <span aria-hidden="true">/</span>
        {id ? (
          <Link to={listView ? '/course-category?view=list' : '/course-category'}>
            {t('nav.courses')}
          </Link>
        ) : <span>{t('nav.courses')}</span>}
        {category.item && <><span aria-hidden="true">/</span><span>{title}</span></>}
      </nav>
      <header className="catalog-intro">
        <h1 className="display">{title}</h1>
        <Link className="btn" to={category.item ? `/contacts?category=${category.item.id}` : '/contacts'}>
          {t('header.enrollNow')}
          <ArrowUpRight aria-hidden="true" size={20} />
        </Link>
      </header>

      {(categories.error || category.error || catalog.error) && (
        <p className="state" role="alert">
          {t('common.error')}
          <button className="text-link" type="button" onClick={retry}>{t('common.retry')}</button>
        </p>
      )}

      <div className="catalog">
        <nav aria-labelledby="catalog-filter">
          <h2 id="catalog-filter" className="eyebrow">{t('categories.filter')}</h2>
          <ul className="catalog-filters">
            <li><CategoryCard listView={listView} /></li>
            {categories.items.map((item) => (
              <li key={item.id}><CategoryCard category={item} listView={listView} /></li>
            ))}
          </ul>
          {categories.loading && <p role="status" className="state">{t('common.loading')}</p>}
        </nav>

        <section ref={results} className="catalog-results" tabIndex={-1} aria-labelledby="catalog-title">
          <div className="catalog-tools">
            <h2 id="catalog-title" className="eyebrow">
              {t(id ? 'categories.coursesInCategory' : 'categories.all')}
              {courses.length > 0 && (
                <span aria-live="polite">{offset + 1}–{offset + courses.length} / {catalog.items.length}</span>
              )}
            </h2>
            {courses.length > 0 && (
              <div className="catalog-view">
                <button type="button" aria-label={t('categories.grid')} title={t('categories.grid')}
                  aria-pressed={!listView} onClick={() => changeView(false)}>
                  <LayoutGrid aria-hidden="true" size={20} />
                </button>
                <button type="button" aria-label={t('categories.list')} title={t('categories.list')}
                  aria-pressed={listView} onClick={() => changeView(true)}>
                  <List aria-hidden="true" size={22} />
                </button>
              </div>
            )}
          </div>

          {catalog.loading && <p className="state" role="status">{t('common.loading')}</p>}
          {!catalog.loading && !catalog.error && courses.length === 0 && (
            <p className="state" role="status">{t('common.empty')}</p>
          )}

          {courses.length > 0 && (
            <ul className={listView ? 'course-grid course-grid--list' : 'course-grid'}>
              {courses.map((course, index) => (
                <li key={course.id}><CourseCard course={course} priority={index === 0} /></li>
              ))}
            </ul>
          )}

          {pageCount > 1 && (
            <nav className="catalog-pages" aria-label={t('categories.pagination')}>
              <button type="button" aria-label={t('categories.prev')} disabled={page === 1}
                onClick={() => changePage(page - 1)}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              {numbers.map((number) => (
                <button key={number} type="button" aria-label={t('categories.page', { number })}
                  aria-current={number === page ? 'page' : undefined} onClick={() => changePage(number)}>
                  {number}
                </button>
              ))}
              <button type="button" aria-label={t('categories.next')} disabled={page === pageCount}
                onClick={() => changePage(page + 1)}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </nav>
          )}
        </section>
      </div>

      {category.item && (
        <div className="discussion" key={id}>
          <CommentList category={id} refreshKey={refreshKey} />
          <CommentForm category={id} onCreated={() => setRefreshKey(key => key + 1)} />
        </div>
      )}
    </main>
  )
}
