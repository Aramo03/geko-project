import { useTranslation } from 'react-i18next'
import { useCollection } from '../../lib/useCollection.js'
import CollectionState from '../CollectionState/CollectionState.jsx'
import { starsFor } from './reviews.js'
import './reviews.css'

export default function Reviews() {
  const { t } = useTranslation()
  const reviews = useCollection('/api/reviews/')
  return (
    <section className="reviews section" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="reviews-title" className="headline"><span className="folio" aria-hidden="true">06</span>{t('home.reviews')}</h2>
        </div>
        <CollectionState resource={reviews} empty="home.noReviews" />
        <div className="reviews__columns">
          {reviews.items.map(review => {
            const rating = starsFor(review.rating)
            return (
              <figure key={review.id}>
                <blockquote>{review.text}</blockquote>
                <figcaption>
                  {review.full_name}
                  {rating > 0 && (
                    <span role="img" aria-label={t('home.reviewsRating', { rating })}>
                      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
                    </span>
                  )}
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
