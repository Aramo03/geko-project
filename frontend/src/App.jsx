import { lazy, Suspense, useEffect, useRef } from 'react'
import { Route, Routes, matchPath, useLocation, useNavigationType } from 'react-router-dom'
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
  if (matchPath('/', pathname)) return 'pageTitles.home'
  if (matchPath('/about-us', pathname)) return 'pageTitles.about'
  if (matchPath('/course-category', pathname)) return 'pageTitles.categories'
  if (matchPath('/course-category/:id', pathname)) return 'pageTitles.category'
  if (matchPath('/courses/:id', pathname)) return 'pageTitles.course'
  if (matchPath('/events/:tab?/:id?', pathname)) return 'pageTitles.events'
  if (matchPath('/contacts', pathname)) return 'pageTitles.contacts'
  return 'pageTitles.notFound'
}

export default function App() {
  const { t, i18n } = useTranslation()
  const { pathname, hash } = useLocation()
  const navigation = useNavigationType()

  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    if (navigation === 'POP' || hash) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('content')?.focus({ preventScroll: true })
  }, [pathname, hash, navigation])

  useEffect(() => {
    document.title = t(pageTitleKey(pathname))
  }, [pathname, t, i18n.language])

  return (
    <UiBlocksProvider>
      <Header />
      <div id="content" tabIndex={-1}>
        <Suspense
          fallback={
            <p className="wrap section state" role="status">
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
      </div>
      <Footer />
    </UiBlocksProvider>
  )
}
