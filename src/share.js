// Share buttons: one event, or the whole app.
import { fmtTime, fullDate, runsLabel } from './utils'

const APP_URL = `${window.location.origin}${import.meta.env.BASE_URL}`

// A link that opens this exact event (App.jsx reads the ?event= part)
export const eventLink = (id) => `${APP_URL}?event=${encodeURIComponent(id)}`

// Opens the phone's share menu. No share menu (some laptops)? Copies the link instead.
// Returns 'shared', 'copied', or 'closed'
async function share({ title, text, url }) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url })
      return 'shared'
    } catch (err) {
      if (err.name === 'AbortError') return 'closed' // they changed their mind
    }
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`)
    return 'copied'
  } catch {
    window.prompt('Copy this link:', url)
    return 'closed'
  }
}

// "Gameapalooza · Fri, Jan 22, 5pm · University Union" + the link
export function shareEvent(e) {
  const when = `${e.runs ? runsLabel(e) : fullDate(e.startAt)}${e.allDay ? '' : `, ${fmtTime(e.startAt)}`}`
  const where = e.place.split(/,| - /)[0]
  return share({ title: e.title, text: `${e.title} · ${when} · ${where}`, url: eventLink(e.id) })
}

export const shareApp = () => share({
  title: 'Common Ground', text: 'Common Ground: Sac State events in one place, and people to go with.', url: APP_URL,
})
