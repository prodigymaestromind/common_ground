// Sacramento time.
//
// Events happen on campus, so the app always shows CAMPUS time, even when the phone is somewhere
// else (like a student visiting family in New York). Use these instead of d.getHours(),
// d.setHours() and so on, because those use the phone's own time zone.
export const ZONE = 'America/Los_Angeles'

const parts = new Intl.DateTimeFormat('en-US', {
  timeZone: ZONE, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric',
})

// What a clock and calendar on campus say at this moment: { year, month (1-12), day, hour, minute, weekday (0 = Sunday) }
export function campus(d = Date.now()) {
  const p = Object.fromEntries(parts.formatToParts(new Date(d)).map((x) => [x.type, Number(x.value)]))
  return { year: p.year, month: p.month, day: p.day, hour: p.hour, minute: p.minute, second: p.second, weekday: new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() }
}

// The other way around: a campus date and time -> a real Date
export function campusDate(year, month, day, hour = 0, minute = 0) {
  const want = Date.UTC(year, month - 1, day, hour, minute)
  let t = want
  // twice, so it's also right on the days the clocks change
  for (let i = 0; i < 2; i++) {
    const c = campus(t)
    t += want - Date.UTC(c.year, c.month - 1, c.day, c.hour, c.minute)
  }
  return new Date(t)
}

// Midnight on campus, at the start of that day
export function startOfDay(d = Date.now()) {
  const c = campus(d)
  return campusDate(c.year, c.month, c.day)
}

// From form boxes: ('2027-01-22', '17:00') -> a real Date
export function fromForm(date, time) {
  const [y, m, d] = (date || '').split('-').map(Number)
  const [h, min] = (time || '').split(':').map(Number)
  return [y, m, d, h, min].some((n) => !Number.isFinite(n)) ? new Date(NaN) : campusDate(y, m, d, h, min)
}

// Today on campus, for a date box: '2027-01-22'
export function todayForForm() {
  const c = campus()
  return `${c.year}-${String(c.month).padStart(2, '0')}-${String(c.day).padStart(2, '0')}`
}

// True when the phone's clock doesn't match campus at that moment (then we add "Sacramento time")
export const phoneIsElsewhere = (d) => {
  const x = new Date(d), c = campus(x)
  return x.getHours() !== c.hour || x.getMinutes() !== c.minute || x.getDate() !== c.day
}
