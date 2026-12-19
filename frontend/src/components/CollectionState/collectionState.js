export function stateLabel({ loading, error, items }, empty = 'common.empty') {
  if (loading) return 'common.loading'
  if (error) return 'common.error'
  return items.length ? null : empty
}
