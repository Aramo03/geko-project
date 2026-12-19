import { useTranslation } from 'react-i18next'
import { pickTranslation } from '../../api/client.js'
import { useCollection } from '../../lib/useCollection.js'
import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import CollectionState from '../CollectionState/CollectionState.jsx'
import { lessonImage } from './lessons.js'
import './lessons.css'

export default function Lessons() {
  const { t } = useTranslation()
  const lessons = useCollection('/api/lesson_info/')
  return (
    <section className="wrap section lessons" aria-labelledby="lessons-title">
      <div className="section-head">
        <h2 id="lessons-title" className="headline"><span className="folio" aria-hidden="true">04</span>{t('home.lessons')}</h2>
      </div>
      <div>
        <CollectionState resource={lessons} empty="home.noLessons" />
        {lessons.items.map(lesson => {
          const translation = pickTranslation(lesson.translations)
          const title = translation?.title || t('home.untitled')
          return (
            <article key={lesson.id}>
              <OptimizedImage src={lessonImage(lesson)} alt={t('home.lessonImageAlt', { title })} />
              <h3>{title}</h3>
              {translation?.content && <p>{translation.content}</p>}
            </article>
          )
        })}
      </div>
    </section>
  )
}
