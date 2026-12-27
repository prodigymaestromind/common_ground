// ============================================================
// The real "I'm going" counter (Supabase "going" table).
//
// The app never touches the table directly. It uses two database functions:
//   going_counts()  -> the total for each event (never who)
//   set_going(...)  -> add or remove this browser, and get the new total back
//
// There is no real sign-in yet, so this counts BROWSERS, not people.
// Each browser gets a random ID. It has no name or email in it.
// ============================================================
import { SUPABASE_URL, SUPABASE_KEY, WAIT_MS } from './supabase'

const VISITOR_KEY = 'common-ground-visitor' // this browser's random ID
const SENT_KEY = 'common-ground-going-sent' // events the database already counted us for

// Runs a database function
async function call(name, args = {}) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(WAIT_MS),
  })
  if (!res.ok) throw new Error(`Supabase answered ${res.status}`)
  return res.json()
}

// This browser's random ID, made the first time it's needed
function visitorId() {
  let id = localStorage.getItem(VISITOR_KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(VISITOR_KEY, id)
  }
  return id
}

const readSent = () => new Set(JSON.parse(localStorage.getItem(SENT_KEY) || '[]'))
const saveSent = (sent) => localStorage.setItem(SENT_KEY, JSON.stringify([...sent]))

// All the totals, like { 2: 5, 7: 12 } (database event number -> how many are going).
// Returns null if the database can't be reached. Then events just say "New event".
export async function loadCounts() {
  try {
    const rows = await call('going_counts')
    return Object.fromEntries(rows.map((r) => [r.event_id, Number(r.total)]))
  } catch (err) {
    console.warn('Common Ground: could not load the going counts.', err.message)
    return null
  }
}

let latest = [] // database numbers of the events we're going to right now
let busy = false

// Makes the database match what this browser is going to.
//   - Only one request at a time, so quick taps (going, undo, going) can't get mixed up.
//   - If a request fails, it tries again on the next tap or the next time the app opens.
// onTotal(eventNumber, total) runs each time the database sends back a new total.
export async function syncGoing(eventNumbers, onTotal) {
  latest = eventNumbers
  if (busy) return // the loop below will pick up the newest list
  busy = true
  try {
    for (;;) {
      const sent = readSent()
      const add = latest.find((n) => !sent.has(n))
      const remove = [...sent].find((n) => !latest.includes(n))
      const next = add ?? remove
      if (next === undefined) break // everything matches
      const going = add !== undefined
      const total = await call('set_going', { p_event_id: next, p_visitor_id: visitorId(), p_going: going })
      if (going) sent.add(next)
      else sent.delete(next)
      saveSent(sent)
      onTotal(next, Number(total))
    }
  } catch (err) {
    console.warn('Common Ground: could not update the going count, will try again later.', err.message)
  } finally {
    busy = false
  }
}
