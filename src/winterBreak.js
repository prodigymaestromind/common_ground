// ============================================================
// The winter break note ("Some events may be canceled or closed").
// It turns itself on and off by date, so no push is needed to remove it.
//
// Dates are from the Sac State academic calendar (catalog.csus.edu/academic-calendar):
//   Campus closed: Dec 25, 2026 to Jan 1, 2027
//   Spring 2027 classes begin: Jan 25, 2027
//
// NEXT YEAR: just change the two dates below.
// ============================================================
const BREAK_START = new Date('2026-12-25T00:00:00-08:00') // first day of the break
const BREAK_END = new Date('2027-01-25T00:00:00-08:00') // first day of spring classes (the note is gone by then)

// True if a date is inside the break. With no date, it checks right now.
export const isWinterBreak = (date = Date.now()) => date >= BREAK_START && date < BREAK_END
