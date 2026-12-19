import { useEffect, useRef, useState } from 'react'

export function useApproachingForm() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true)
        observer.disconnect()
      }
    }, { rootMargin: '600px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return { ref, show }
}
