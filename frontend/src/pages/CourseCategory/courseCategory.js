const PAGE_SIZE = 6

export function catalogPage(courses, requestedPage) {
  const pageCount = Math.ceil(courses.length / PAGE_SIZE)
  const requested = Number(requestedPage)
  const page = Number.isInteger(requested) ? Math.max(1, Math.min(requested, pageCount)) : 1
  const offset = (page - 1) * PAGE_SIZE
  const first = Math.max(1, Math.min(page - 1, pageCount - 2))
  return {
    page,
    pageCount,
    offset,
    courses: courses.slice(offset, offset + PAGE_SIZE),
    numbers: Array.from({ length: Math.min(3, pageCount) }, (_, i) => first + i),
  }
}

export function catalogParams(current, page, listView) {
  const next = new URLSearchParams(current)
  if (page > 1) next.set('page', page)
  else next.delete('page')
  if (listView) next.set('view', 'list')
  else next.delete('view')
  return next
}
