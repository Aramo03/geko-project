import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check } from 'lucide-react'
import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import { categoryImage, categoryLabel } from './categoryCard.js'
import './categoryCard.css'

export default function CategoryCard({ category, listView = false }) {
  const { t } = useTranslation()
  const label = category ? categoryLabel(category) || t('categories.untitled') : t('categories.all')
  const image = categoryImage(category)
  const pathname = category ? `/course-category/${category.id}` : '/course-category'

  return (
    <NavLink
      className="category-card"
      to={{ pathname, search: listView ? '?view=list' : '' }}
      end
    >
      {({ isActive }) => (
        <>
          {image && <OptimizedImage className="category-card__image" src={image} alt="" />}
          <span>{label}</span>
          {isActive
            ? <Check size={18} aria-hidden="true" />
            : <ArrowUpRight size={18} aria-hidden="true" />}
        </>
      )}
    </NavLink>
  )
}
