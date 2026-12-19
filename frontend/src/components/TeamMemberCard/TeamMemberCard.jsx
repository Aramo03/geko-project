import { useTranslation } from 'react-i18next'
import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import { getTeamImage, getTeamTranslation, memberInitials } from './teamMember.js'
import './teamMember.css'

export default function TeamMemberCard({ member, index }) {
  const { t, i18n } = useTranslation()
  const translation = getTeamTranslation(member.translations, i18n.language)
  const image = getTeamImage(member)
  const number = String(index + 1).padStart(2, '0')
  const name = translation?.name?.trim() || `${t('about.team')} / ${number}`

  return (
    <article className="team-member">
      <div className="team-member__portrait">
        <span aria-hidden="true">{memberInitials(translation?.name) || number}</span>
        {image && (
          <OptimizedImage
            src={image}
            alt={t('about.memberImageAlt', { name })}
            width={480}
            height={540}
            sizes="(max-width: 640px) 30vw, (max-width: 1000px) 45vw, 25vw"
          />
        )}
      </div>
      <div className="team-member__heading">
        <h3>{name}</h3>
        {translation?.role && <p>{translation.role}</p>}
      </div>
      {translation?.desc && <p className="team-member__bio">{translation.desc}</p>}
    </article>
  )
}
