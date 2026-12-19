import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import am from './am.json'
import en from './en.json'
import ru from './ru.json'

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources: {
    am: { translation: am },
    en: { translation: en },
    ru: { translation: ru }
  },
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['am', 'en', 'ru'],
  nonExplicitSupportedLngs: true,
  load: 'languageOnly',
  detection: {
    order: ['localStorage'],
    caches: ['localStorage'],
    convertDetectedLanguage: (lng) => lng.split('-')[0],
  },
  interpolation: { escapeValue: false },
})

function applyDocumentLang(lng) {
  if (typeof document === 'undefined') return
  const code = (lng || 'en').split('-')[0]
  document.documentElement.lang = code
  // Keep GEKO's am contract on html, use the Armenian language tag for the content.
  document.getElementById('root')?.setAttribute('lang', code === 'am' ? 'hy' : code)
}

applyDocumentLang(i18n.resolvedLanguage || i18n.language)
i18n.on('languageChanged', applyDocumentLang)

export default i18n
