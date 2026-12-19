export function nextPath(key, index, count) {
  if (key === 'ArrowDown') return (index + 1) % count
  if (key === 'ArrowUp') return (index - 1 + count) % count
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  return null
}

export function coursesFor(items, id) {
  return items.filter(course => course.category?.id === id)
}
