import OptimizedImage from '../OptimizedMedia/OptimizedImage.jsx'
import { courseImage } from '../CourseCard/courseCard.js'
import { printFor, PRINTS } from './courseCover.js'
import './courseCover.css'

export default function CourseCover({ course, alt = '', priority = false }) {
  const print = printFor(course.id)
  return (
    <div className={`course-cover course-cover--${print}`}>
      <svg viewBox="0 0 256 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="currentColor">
        <path d={PRINTS[print]} fillRule="evenodd" />
      </svg>
      <OptimizedImage src={courseImage(course)} alt={alt} className="course-card__image"
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 32vw" priority={priority} />
    </div>
  )
}
