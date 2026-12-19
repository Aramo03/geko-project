import { useTranslation } from 'react-i18next'
import { Plus } from 'lucide-react'
import { PRINCIPLES } from './whyGeko.js'
import './whyGeko.css'

export default function WhyGeko() {
  const { t } = useTranslation()
  return (
    <div className="why-geko">
      {PRINCIPLES.map(key => (
        <details name="principles" key={key}>
          <summary>{t(`about.values.${key}.title`)} <Plus size={20} aria-hidden /></summary>
          <p>{t(`about.values.${key}.text`)}</p>
        </details>
      ))}
    </div>
  )
}
