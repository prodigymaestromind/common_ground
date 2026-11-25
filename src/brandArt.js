// The Common Ground logo: the bridge over the river (inspired by the Guy West Bridge).
// Plain SVG text, so the app (Logo) and the icon script (scripts/make-icons.mjs) use the same drawing.
// Drawn on a 150 x 150 grid.

// ---------- Holiday themes ----------
// Thanksgiving is the 4th Thursday of November.
export function thanksgivingDay(year) {
  const firstDay = new Date(year, 10, 1).getDay() // 0 = Sunday
  return 1 + ((4 - firstDay + 7) % 7) + 21
}
// Thanksgiving look: Nov 15 through Thanksgiving Day.
// Christmas look: the day after Thanksgiving through Jan 1.
// Preview any day by adding ?theme=thanksgiving, ?theme=christmas or ?theme=none to the address.
export function currentTheme(d = new Date()) {
  try {
    const pick = new URLSearchParams(window.location.search).get('theme')
    if (pick === 'thanksgiving' || pick === 'christmas') return pick
    if (pick === 'none') return null
  } catch { /* no window (icon script) */ }
  const m = d.getMonth(), day = d.getDate(), tg = thanksgivingDay(d.getFullYear())
  if (m === 10 && day >= 15 && day <= tg) return 'thanksgiving'
  if ((m === 10 && day > tg) || m === 11 || (m === 0 && day === 1)) return 'christmas'
  return null
}
// The Thanksgiving greeting only shows Thanksgiving week (Monday to Thursday)
export const isThanksgivingWeek = (d = new Date()) => {
  const tg = thanksgivingDay(d.getFullYear())
  return d.getMonth() === 10 && d.getDate() >= tg - 3 && d.getDate() <= tg
}

const GOLD = '#c9a643'
const towers = `<rect x="35" y="28" width="4" height="84" fill="${GOLD}"/><rect x="41" y="28" width="4" height="84" fill="${GOLD}"/>
<rect x="105" y="28" width="4" height="84" fill="${GOLD}"/><rect x="111" y="28" width="4" height="84" fill="${GOLD}"/>
<rect x="35" y="40" width="10" height="3" fill="${GOLD}"/><rect x="35" y="62" width="10" height="3" fill="${GOLD}"/>
<rect x="105" y="40" width="10" height="3" fill="${GOLD}"/><rect x="105" y="62" width="10" height="3" fill="${GOLD}"/>`
const cables = `<path d="M30 70 Q36 56 40 32 Q75 128 110 32 Q114 56 120 70" fill="none" stroke="${GOLD}" stroke-width="2.5"/>
<path d="M50 55 V93 M60 71 V93 M70 79 V93 M80 79 V93 M90 71 V93 M100 55 V93" stroke="${GOLD}" stroke-width="1.5"/>`
const trees = `<circle cx="14" cy="78" r="14" fill="#3f9b6e"/><circle cx="24" cy="86" r="11" fill="#2f7d58"/>
<circle cx="136" cy="78" r="14" fill="#3f9b6e"/><circle cx="126" cy="86" r="11" fill="#2f7d58"/>`
const water = (round) => `<path d="${round ? 'M0 100 H150 V118 Q150 150 118 150 H32 Q0 150 0 118 Z' : 'M0 100 H150 V150 H0 Z'}" fill="#3d7f9e"/>
<path d="M30 126 Q38 121 46 126 T62 126 M88 126 Q96 121 104 126 T120 126" fill="none" stroke="#8cc2d6" stroke-width="2" stroke-linecap="round"/>`

// round: rounded tile (in the app, browser tab). Square: for phone home screens, which round the corners themselves.
export function bridgeSvg({ theme = null, round = true } = {}) {
  const christmas = theme === 'christmas'
  const fall = theme === 'thanksgiving'
  const bg = christmas ? '#0a3d2b' : '#0b5a3e'
  const tile = round ? `<rect width="150" height="150" rx="32" fill="${bg}"/>` : `<rect width="150" height="150" fill="${bg}"/>`
  const sky = christmas
    ? `<path d="M24 13 L26.6 20.4 L34.5 20.6 L28.2 25.4 L30.5 33 L24 28.5 L17.5 33 L19.8 25.4 L13.5 20.6 L21.4 20.4 Z" fill="${GOLD}"/>
<g fill="#fff"><circle cx="60" cy="14" r="1.8"/><circle cx="88" cy="20" r="1.5"/><circle cx="132" cy="16" r="2"/><circle cx="74" cy="34" r="1.4"/><circle cx="128" cy="40" r="1.6"/><circle cx="12" cy="50" r="1.5"/><circle cx="56" cy="44" r="1.2"/><circle cx="96" cy="46" r="1.3"/><circle cx="142" cy="58" r="1.4"/><circle cx="64" cy="60" r="1.2"/></g>`
    : fall
      ? `<circle cx="24" cy="24" r="9" fill="#e8893a"/>
<g fill="#e8893a"><ellipse cx="62" cy="18" rx="3.5" ry="2" transform="rotate(30 62 18)"/><ellipse cx="128" cy="30" rx="3.5" ry="2" transform="rotate(-20 128 30)"/><ellipse cx="88" cy="40" rx="3" ry="1.8" transform="rotate(50 88 40)"/></g>
<g fill="#c9483a"><ellipse cx="100" cy="16" rx="3.5" ry="2" transform="rotate(-35 100 16)"/><ellipse cx="18" cy="52" rx="3" ry="1.8" transform="rotate(20 18 52)"/></g>
<g fill="${GOLD}"><ellipse cx="140" cy="54" rx="3" ry="1.8" transform="rotate(40 140 54)"/><ellipse cx="72" cy="62" rx="3" ry="1.8" transform="rotate(-25 72 62)"/></g>`
      : `<circle cx="24" cy="24" r="9" fill="${GOLD}"/>`
  const lights = christmas
    ? `<circle cx="47" cy="50" r="2.6" fill="#e0483e"/><circle cx="55" cy="63" r="2.6" fill="#f4ecd3"/><circle cx="63" cy="73" r="2.6" fill="#3fbf6e"/><circle cx="71" cy="78.5" r="2.6" fill="#e0483e"/><circle cx="79" cy="78.5" r="2.6" fill="#f4ecd3"/><circle cx="87" cy="73" r="2.6" fill="#3fbf6e"/><circle cx="95" cy="63" r="2.6" fill="#e0483e"/><circle cx="103" cy="50" r="2.6" fill="#f4ecd3"/><circle cx="34" cy="58" r="2.4" fill="#3fbf6e"/><circle cx="116" cy="58" r="2.4" fill="#e0483e"/>`
    : ''
  const snowCaps = christmas
    ? `<rect x="34" y="25" width="12" height="4" rx="2" fill="#fff"/><rect x="104" y="25" width="12" height="4" rx="2" fill="#fff"/>`
    : ''
  const deck = `<rect x="24" y="93" width="102" height="5" fill="${GOLD}"/>${christmas ? '<rect x="24" y="91" width="102" height="2.5" rx="1" fill="#fff"/>' : ''}`
  const banks = `<path d="M0 92 Q14 88 28 96 L28 100 H0 Z M150 92 Q136 88 122 96 L122 100 H150 Z" fill="${christmas ? '#fff' : fall ? '#8a5a2a' : '#2f7d58'}"/>`
  const treeSet = fall
    ? `<circle cx="14" cy="78" r="14" fill="#e8893a"/><circle cx="24" cy="86" r="11" fill="#c9483a"/>
<circle cx="136" cy="78" r="14" fill="${GOLD}"/><circle cx="126" cy="86" r="11" fill="#e8893a"/>`
    : trees
  const treeSnow = christmas
    ? `<path d="M2 72 Q14 60 26 70 Q14 66 2 72 Z M124 70 Q136 60 148 72 Q136 66 124 70 Z M15 82 Q24 74 33 82 Q24 79 15 82 Z M117 82 Q126 74 135 82 Q126 79 117 82 Z" fill="#fff"/>
<circle cx="10" cy="76" r="2" fill="#e0483e"/><circle cx="140" cy="80" r="2" fill="${GOLD}"/><circle cx="20" cy="88" r="2" fill="${GOLD}"/><circle cx="130" cy="88" r="2" fill="#e0483e"/>`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">${tile}${sky}${water(round)}${cables}${lights}${towers}${snowCaps}${deck}${treeSet}${treeSnow}${banks}</svg>`
}

export const bridgeDataUri = (opts) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(bridgeSvg(opts))}`
