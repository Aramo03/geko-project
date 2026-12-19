const locales = { am: 'hy-AM', en: 'en-GB', ru: 'ru-RU' }
const months = [
  'հունվարի', 'փետրվարի', 'մարտի', 'ապրիլի', 'մայիսի', 'հունիսի',
  'հուլիսի', 'օգոստոսի', 'սեպտեմբերի', 'հոկտեմբերի', 'նոյեմբերի', 'դեկտեմբերի',
]

export function formatDate(date, language, options) {
  const code = language?.split('-')[0]
  const locale = locales[code] || locales.en
  // Some Chromium builds omit Armenian locale data and silently return English.
  if (code === 'am' && !Intl.DateTimeFormat.supportedLocalesOf(locale).length) {
    const month = months[date.getMonth()]
    const day = options.day ? date.getDate() + ' ' : ''
    return day + (options.month === 'short' ? month.slice(0, 3) + '․' : month) + ' ' + date.getFullYear()
  }
  return date.toLocaleDateString(locale, options)
}
