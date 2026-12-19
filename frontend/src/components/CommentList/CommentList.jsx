import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { api } from '../../api/client.js'
import {
  asCommentList,
  commentInitial,
  formatCommentDate,
  getCommentParams,
} from './commentList.js'
import './commentList.css'

export default function CommentList({
  category,
  popularCourse,
  refreshKey = 0,
}) {
  const { t, i18n } = useTranslation()
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const params = getCommentParams({ category, popularCourse })
    let cancelled = false
    setLoading(true)
    setError(false)
    setComments([])

    if (!params) {
      setLoading(false)
      setError(true)
      return undefined
    }

    api
      .get('/api/comments/', { params })
      .then((response) => {
        if (cancelled) return
        const list = asCommentList(response.data)
        if (!list) {
          setError(true)
          return
        }
        setComments(list.filter((item) => item.is_approved !== false && !item.parent))
      })
      .catch(() => {
        if (!cancelled) setError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [category, popularCourse, refreshKey, i18n.language, attempt])

  return (
    <section className="comment-list">
      <h2 className="comment-list-title">{t('comments.title')}</h2>

      {loading ? <p className="state" role="status">{t('common.loading')}</p> : null}
      {!loading && error ? (
        <div className="state" role="alert">
          <p>{t('common.error')}</p>
          <button className="text-link" type="button" onClick={() => setAttempt((n) => n + 1)}>
            {t('common.retry')}
          </button>
        </div>
      ) : null}
      {!loading && !error && comments.length === 0 ? (
        <p className="state" role="status">{t('comments.empty')}</p>
      ) : null}
      {!loading && !error && comments.length > 0 ? (
        <ul className="comment-list-items">
          {comments.map((comment) => (
            <li key={comment.id} className="comment-card">
              <div className="comment-card-head">
                <span className="comment-avatar" aria-hidden="true">
                  {commentInitial(comment.full_name)}
                </span>
                <div className="comment-card-meta">
                  <h3 className="comment-card-name">{comment.full_name}</h3>
                  {comment.created_at && (
                    <time className="comment-card-date" dateTime={comment.created_at}>
                      {formatCommentDate(comment.created_at, i18n.language)}
                    </time>
                  )}
                </div>
              </div>
              <p className="comment-card-text">{comment.text}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
