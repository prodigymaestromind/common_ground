// Campus places: map pins + the tile colors/icons used when an event has no photo.
// COORDINATES
//   Exact, copied from Google Maps by Prodigy (Dec 2026):
//     Union, Library, Library Quad, The WELL, Capistrano, Kadema, Guy West Bridge (campus side)
//   Still close guesses (no events there right now): Riverside, The Nest, Lassen, Shasta, Mendocino, TEB
//   To fix one: right-click the spot in Google Maps, copy the numbers, and change lat and lng below.

export const CAMPUS_CENTER = [38.5603, -121.4245]

export const PLACES = {
  union: { name: 'University Union', short: 'Union', lat: 38.559735, lng: -121.422149, colors: ['#0b5a3e', '#1f7a55'], icon: '🏛️' },
  library: { name: 'University Library', short: 'Library', lat: 38.559564, lng: -121.423566, colors: ['#2d4a6b', '#3f6a96'], icon: '📚' },
  quad: { name: 'Library Quad', short: 'Quad', lat: 38.560243, lng: -121.423708, colors: ['#3d7a2a', '#68a346'], icon: '🌳' },
  well: { name: 'The WELL', short: 'WELL', lat: 38.557056, lng: -121.423435, colors: ['#1d6b73', '#2d97a1'], icon: '💪' },
  riverside: { name: 'Riverside Hall', short: 'Riverside', lat: 38.561, lng: -121.4224, colors: ['#3a3f7a', '#5a61b0'], icon: '💻' },
  nest: { name: 'The Nest', short: 'Nest', lat: 38.5619, lng: -121.4269, colors: ['#7a5a12', '#b58a24'], icon: '🏐' },
  kadema: { name: 'Kadema Hall', short: 'Kadema', lat: 38.562393, lng: -121.425279, colors: ['#8a3d2a', '#c0623f'], icon: '🎨' },
  lassen: { name: 'Lassen Hall', short: 'Lassen', lat: 38.5622, lng: -121.4255, colors: ['#5b3d7a', '#8a5bb0'], icon: '🏫' },
  shasta: { name: 'Shasta Hall (University Theatre)', short: 'Shasta', lat: 38.5647, lng: -121.4239, colors: ['#4a2d6b', '#7a4aa0'], icon: '🎭' },
  mendocino: { name: 'Mendocino Hall', short: 'Mendocino', lat: 38.5627, lng: -121.4236, colors: ['#2d5a6b', '#3f8096'], icon: '🏛️' },
  teb: { name: 'Tschannen Engineering Building', short: 'TEB', lat: 38.5615, lng: -121.4228, colors: ['#3a3f7a', '#5a61b0'], icon: '🛠️' },
  capistrano: { name: 'Capistrano Hall', short: 'Capistrano', lat: 38.560177, lng: -121.425231, colors: ['#6b2d4a', '#a0456f'], icon: '🎷' },
  bridge: { name: 'Guy West Bridge', short: 'Guy West Bridge', lat: 38.561759, lng: -121.421346, colors: ['#8a5a1d', '#c08a35'], icon: '🌉' },
}

// Guess the place from free text (used for events people post)
export function placeFromText(text = '') {
  const t = text.toLowerCase()
  if (t.includes('guy west')) return 'bridge'
  if (t.includes('union') || t.includes('ballroom') || t.includes('redwood')) return 'union'
  if (t.includes('quad')) return 'quad'
  if (t.includes('library')) return 'library'
  if (t.includes('well')) return 'well'
  if (t.includes('riverside')) return 'riverside'
  if (t.includes('nest')) return 'nest'
  if (t.includes('kadema')) return 'kadema'
  if (t.includes('lassen')) return 'lassen'
  if (t.includes('capistrano')) return 'capistrano'
  if (t.includes('shasta')) return 'shasta'
  if (t.includes('mendocino')) return 'mendocino'
  if (t.includes('tschannen') || t.includes('teb')) return 'teb'
  return 'union'
}
