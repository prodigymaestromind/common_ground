// ============================================================
// Gets the events from the database (Supabase).
//
// How it works:
//   1. The app opens with the saved copy in realEvents.js, so there is no blank screen.
//   2. loadEvents() asks Supabase for the "events" table.
//   3. If that works, store.jsx swaps in the database events.
//      If it fails (no internet, Supabase is down), the app keeps the saved copy.
//
// To change an event: Supabase > Table Editor > events. No push needed, just refresh the site.
// ============================================================
import { interestById } from './data'

// Both of these are PUBLIC on purpose. The database rules only let visitors VIEW events.
// Never put a secret key (sb_secret_... or service_role) or the database password in this code.
const SUPABASE_URL = 'https://qrttxgjpbypqvkvctzyy.supabase.co'
const SUPABASE_KEY = 'sb_publishable_NUrqhY4_vt_ah9qP-YIt3w_DHaraVjM'

const WAIT_MS = 8000 // stop waiting after 8 seconds
const TWO_HOURS = 2 * 60 * 60 * 1000

// The database keeps cost as text. The app wants the number 0 for free events (so they say "Free"),
// a number for a simple price, and text for anything else, like "$32–$47".
function toCost(cost) {
  const text = (cost ?? '').trim()
  if (!text) return 'See official page'
  if (/^free$/i.test(text)) return 0
  return /^\$?\d+(\.\d+)?$/.test(text) ? Number(text.replace('$', '')) : text
}

// Turns one database row into the event shape the app uses (starts_at -> startAt, and so on).
// The backups after ?? and || are for events typed into Supabase by hand with some boxes left blank.
function toEvent(row) {
  const interest = interestById[row.interest] ? row.interest : 'culture'
  return {
    id: row.source_id || `db-${row.id}`,
    title: row.title,
    desc: row.description || 'See the official page for details.',
    more: row.more || undefined,
    place: row.location || (row.online ? 'Online' : 'Place to be announced'),
    placeId: row.place_id || undefined,
    startAt: row.starts_at,
    endAt: row.ends_at || new Date(new Date(row.starts_at).getTime() + TWO_HOURS).toISOString(), // no end time: guess 2 hours
    allDay: row.all_day,
    online: row.online,
    offCampus: row.off_campus,
    host: row.host || 'Sac State',
    interest,
    emoji: row.emoji || interestById[interest].emoji,
    cost: toCost(row.cost),
    soloFriendly: row.solo_friendly,
    source: row.source || 'Sac State Events',
    link: row.link || 'https://events.csus.edu/',
    image: row.image || undefined,
  }
}

// Returns the list of events, or null if the database can't be reached (the app keeps its saved copy).
export async function loadEvents() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/events?select=*&order=starts_at`, {
      headers: { apikey: SUPABASE_KEY },
      signal: AbortSignal.timeout(WAIT_MS),
    })
    if (!res.ok) throw new Error(`Supabase answered ${res.status}`)
    const rows = await res.json()
    if (!rows.length) throw new Error('The events table is empty')
    console.info(`Common Ground: ${rows.length} events loaded from Supabase`)
    return rows.map(toEvent)
  } catch (err) {
    console.warn('Common Ground: using the saved events.', err.message)
    return null
  }
}
