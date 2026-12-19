import { createContext, useContext, useMemo } from 'react'
import { mediaUrl } from '../api/client.js'
import { useCollection } from './useCollection.js'

export function findBlock(blocks, key) {
  if (!Array.isArray(blocks)) return null
  return blocks.find((item) => item?.key === key && item.is_visible !== false) || null
}

export function payloadOf(blocks, key) {
  const block = findBlock(blocks, key)
  return block?.payload && typeof block.payload === 'object' ? block.payload : {}
}

function stringField(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function localizedText(value, language) {
  if (typeof value === 'string') return value.trim()
  if (!value || typeof value !== 'object' || Array.isArray(value)) return ''
  const code = String(language || 'en').split('-')[0]
  const picked = [value[code], value.en, value.ru, value.am].find(
    (item) => typeof item === 'string' && item.trim(),
  )
  return picked ? picked.trim() : ''
}

export function contactChannels(blocks) {
  const contacts = payloadOf(blocks, 'contacts_bar')
  const header = payloadOf(blocks, 'header')
  const footer = payloadOf(blocks, 'footer')

  const pick = (field) =>
    stringField(contacts[field]) ||
    stringField(header[field]) ||
    stringField(footer[field])

  const logo = stringField(header.logo) || '/images/logo.webp'
  const buttonLink = stringField(header.button_link) || '/contacts'

  return {
    phone: pick('phone'),
    email: pick('email'),
    map: stringField(footer.map),
    logo: logo.startsWith('/media/') ? mediaUrl(logo) : logo,
    buttonLink,
    footerPayload: footer,
  }
}

export function socialLinks(footerPayload) {
  const data = footerPayload || {}
  return [
    { name: 'Facebook', url: data.facebook },
    { name: 'Instagram', url: data.instagram },
    { name: 'LinkedIn', url: data.linkedin },
  ].filter((item) => stringField(item.url))
}

const UiBlocksContext = createContext(null)

function useUiBlocksState() {
  const { items: blocks, loading, error } = useCollection('/api/ui-blocks/', { retain: true })

  const channels = useMemo(() => contactChannels(blocks), [blocks])
  const socials = useMemo(() => socialLinks(channels.footerPayload), [channels])

  return { blocks, loading, error, channels, socials }
}

export function UiBlocksProvider({ children }) {
  const value = useUiBlocksState()
  return <UiBlocksContext.Provider value={value}>{children}</UiBlocksContext.Provider>
}

export function useUiBlocks() {
  const context = useContext(UiBlocksContext)
  if (!context) {
    throw new Error('useUiBlocks must be used within UiBlocksProvider')
  }
  return context
}
