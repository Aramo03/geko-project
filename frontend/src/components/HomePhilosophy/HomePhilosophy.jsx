import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useCollection } from '../../lib/useCollection.js'
import { categoryLabel, categoryImage } from '../CategoryCard/categoryCard.js'
import { courseTitle } from '../CourseCard/courseCard.js'
import CollectionState from '../CollectionState/CollectionState.jsx'
import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import { coursesFor, nextPath } from './homePhilosophy.js'
import './homePhilosophy.css'

export default function HomePhilosophy({ categories, courses, number }) {
  const { t } = useTranslation()
  const ownCategories = useCollection(categories ? null : '/api/categories/')
  const ownCourses = useCollection(courses ? null : '/api/popular_courses/')
  const paths = categories || ownCategories
  const catalog = courses || ownCourses
  const [selection, setSelection] = useState(null)
  const buttons = useRef([])
  const current = paths.items.find(item => item.id === selection) || paths.items[0]
  const connected = coursesFor(catalog.items, current?.id)

  function navigate(event, index) {
    const next = nextPath(event.key, index, paths.items.length)
    if (next === null) return
    event.preventDefault()
    setSelection(paths.items[next].id)
    buttons.current[next].focus()
  }

  return (
    <section id="paths" className="paths section" aria-labelledby="paths-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="paths-title" className="headline">
            {number && <span className="folio" aria-hidden="true">{number}</span>}
            {t('home.paths')}
          </h2>
          <Link className="text-link" to="/course-category">
            {t('categories.viewAll')} <ArrowUpRight aria-hidden size={21} />
          </Link>
        </div>
        <CollectionState resource={paths} empty="home.noPaths" />
        {current && (
          <div className="paths__layout">
            <div className="paths__index" role="tablist" aria-labelledby="paths-title" aria-orientation="vertical">
              {paths.items.map((item, index) => (
                <button key={item.id} id={`path-${item.id}`} ref={node => { buttons.current[index] = node }}
                  type="button" role="tab" aria-selected={item === current} aria-controls="path-preview"
                  tabIndex={item === current ? 0 : -1}
                  onKeyDown={event => navigate(event, index)} onClick={() => setSelection(item.id)}>
                  <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {categoryLabel(item) || t('categories.untitled')}
                  <ArrowRight aria-hidden />
                </button>
              ))}
            </div>

            <div id="path-preview" role="tabpanel" aria-labelledby={`path-${current.id}`} className="paths__preview">
              <div className="paths__sheet" key={current.id}>
                <div className="paths__illustration" aria-hidden="true">
                  <svg viewBox="0 0 260 200" fill="none" stroke="currentColor" strokeWidth="3">
                    <g transform={`rotate(${paths.items.indexOf(current) * 30} 130 100)`}>
                      {Array.from({ length: 11 }, (_, i) => (
                        <ellipse key={i} cx="130" cy="100" rx="116" ry="52" transform={`rotate(${i * 12} 130 100)`} />
                      ))}
                    </g>
                  </svg>
                  <OptimizedImage key={current.id} src={categoryImage(current)} alt="" />
                </div>
                <div className="paths__links">
                  <h3>{categoryLabel(current) || t('categories.untitled')}</h3>
                  <CollectionState resource={{ ...catalog, items: connected }} empty="home.noCourses" />
                  {connected.slice(0, 3).map(course => (
                    <Link key={course.id} to={`/courses/${course.id}`}>
                      {courseTitle(course) || t('course.untitled')} <ArrowUpRight size={18} aria-hidden />
                    </Link>
                  ))}
                  <Link className="btn" to={`/course-category/${current.id}`}>
                    {t('home.openPath')} <ArrowUpRight size={20} aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
