import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { api } from '../api/client.js'

function useResource(path, list, retain = false) {
  const { i18n } = useTranslation()
  const [attempt, setAttempt] = useState(0)
  const [response, setResponse] = useState(null)
  const key = JSON.stringify([path, i18n.language, attempt])

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    api.get(path, { signal: controller.signal }).then(({ data }) => {
      if (controller.signal.aborted) return
      const value = list && !Array.isArray(data) ? data?.results : data
      const valid = list ? Array.isArray(value) : value?.id != null
      setResponse(valid ? { key, value } : { key, error: true })
    }).catch(() => {
      if (!controller.signal.aborted) setResponse({ key, error: true })
    })
    return () => controller.abort()
  }, [key, list, path])

  // Never expose the previous category or locale while a new request starts.
  const current = response?.key === key ? response : null
  return {
    [list ? 'items' : 'item']: current?.value ?? (retain && path && !current ? response?.value : null) ?? (list ? [] : null),
    loading: Boolean(path && !current),
    error: Boolean(current?.error),
    retry: () => setAttempt(n => n + 1),
  }
}

export function useCollection(path, { retain = false } = {}) {
  return useResource(path, true, retain)
}

export function useRecord(path) {
  return useResource(path, false)
}
