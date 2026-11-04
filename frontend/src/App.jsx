import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import { UiBlocksProvider } from './lib/uiBlocks.jsx'
import Home from './pages/Home/Home.jsx'

// Routes other than Home load on demand, so they stay out of the Home chunk.
const About = lazy(() => import('./pages/About/About.jsx'))
const CourseCategory = lazy(() => import('./pages/CourseCategory/CourseCategory.jsx'))
const CourseDetails = lazy(() => import('./pages/CourseDetails/CourseDetails.jsx'))
const Events = lazy(() => import('./pages/Events/Events.jsx'))
const Contacts = lazy(() => import('./pages/Contacts/Contacts.jsx'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound.jsx'))

// Per-route <title> keys (SEO base, wave 6 zone 10). The static fallback
// for crawlers / no-JS lives in index.html.
function pageTitleKey(pathname) {
  if (pathname === '/') return 'pageTitles.home'
  if (pathname === '/about-us') return 'pageTitles.about'
  if (pathname === '/course-category') return 'pageTitles.categories'
  if (pathname.startsWith('/course-category/')) return 'pageTitles.category'
  if (pathname.startsWith('/courses/')) return 'pageTitles.course'
  if (pathname.startsWith('/events')) return 'pageTitles.events'
  if (pathname === '/contacts') return 'pageTitles.contacts'
  return 'pageTitles.notFound'
}

export default function App() {
  const { t, i18n } = useTranslation()
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = t(pageTitleKey(pathname))
  }, [pathname, t, i18n.language])

  // Reuse the About page's staggered rise as content enters the viewport.
  useEffect(() => {
    const root = document.querySelector('main:not(.about-page)')
    if (!root) return undefined

    const revealSelector = 'main > section, main > div, main h1, main h2, article, .ui-rise-in, .about-eyebrow-line, .about-hover-lift, .about-hover-lift-sm, .about-hover-lift-xs'
    const candidates = new Set()
    const reveal = (scope) => {
      if (scope.matches?.(revealSelector)) candidates.add(scope)
      scope.querySelectorAll?.(revealSelector).forEach((item) => candidates.add(item))
    }
    reveal(root)

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            entry.target.classList.add('scroll-reveal-visible')
            observer.unobserve(entry.target)
          })
        }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' })
      : null

    candidates.forEach((element, index) => {
      element.classList.add('scroll-reveal')
      element.style.setProperty('--scroll-reveal-delay', `${(index % 4) * 70}ms`)
      if (observer) observer.observe(element)
      else element.classList.add('scroll-reveal-visible')
    })

    const mutations = new MutationObserver((records) => {
      records.forEach(({ addedNodes }) => addedNodes.forEach((node) => {
        if (node.nodeType !== Node.ELEMENT_NODE) return
        const found = new Set()
        if (node.matches?.(revealSelector)) found.add(node)
        node.querySelectorAll?.(revealSelector).forEach((item) => found.add(item))
        found.forEach((element) => {
          if (element.classList.contains('scroll-reveal')) return
          element.classList.add('scroll-reveal')
          element.style.setProperty('--scroll-reveal-delay', `${(candidates.size % 4) * 70}ms`)
          candidates.add(element)
          if (observer) observer.observe(element)
          else element.classList.add('scroll-reveal-visible')
        })
      }))
    })
    mutations.observe(root, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      observer?.disconnect()
      candidates.forEach((element) => {
        element.classList.remove('scroll-reveal', 'scroll-reveal-visible')
        element.style.removeProperty('--scroll-reveal-delay')
      })
    }
  }, [pathname])

  // <html lang> follows the active UI language (am/en/ru), so screen
  // readers and crawlers never stay on the initial value after a switch.
  useEffect(() => {
    const code = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0]
    document.documentElement.lang = code
  }, [i18n.language, i18n.resolvedLanguage])

  return (
    <UiBlocksProvider>
      <Header />
      <Suspense
        fallback={
          <p className="page-shell" role="status">
            {t('common.loading')}
          </p>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/course-category" element={<CourseCategory />} />
          <Route path="/course-category/:id" element={<CourseCategory />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:tab" element={<Events />} />
          <Route path="/events/:tab/:id" element={<Events />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </UiBlocksProvider>
  )
}
