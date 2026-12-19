import { useTranslation } from 'react-i18next'
import { stateLabel } from './collectionState.js'
import './collectionState.css'

export default function CollectionState({ resource, empty }) {
  const { t } = useTranslation()
  const label = stateLabel(resource, empty)
  if (!label) return null
  return (
    <div className="state collection-state" role={resource.error ? 'alert' : 'status'} aria-busy={resource.loading}>
      <span>{t(label)}</span>
      {resource.error && <button type="button" className="text-link" onClick={resource.retry}>{t('common.retry')}</button>}
    </div>
  )
}
