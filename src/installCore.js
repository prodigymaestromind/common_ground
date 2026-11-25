// Logic for the "Add to Home Screen" card (the card itself is in install.jsx).
// Shows on phones only, once the person seems to like the app:
// right after their first Save / I'm going, or after a minute of browsing. Closed = hidden for 3 weeks.
import { useEffect, useState } from 'react'
import { useStore } from './store'

const WAIT_MS = 60000
const SNOOZE_MS = 21 * 24 * 3600 * 1000

const ua = () => (typeof navigator === 'undefined' ? '' : navigator.userAgent)
export const isIOS = () => /iPhone|iPad|iPod/i.test(ua()) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
export const isPhone = () => isIOS() || /Android/i.test(ua())
// Already opened from the Home Screen?
export const isInstalled = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true

// Android Chrome hands us an "install" event we can use for a one-tap Install button (caught early in main.jsx)
function useInstallEvent() {
  const [evt, setEvt] = useState(() => window.__cgInstallEvent || null)
  useEffect(() => {
    const ready = () => setEvt(window.__cgInstallEvent || null)
    window.addEventListener('cg-install-ready', ready)
    return () => window.removeEventListener('cg-install-ready', ready)
  }, [])
  const install = async () => {
    if (!evt) return false
    evt.prompt()
    const choice = await evt.userChoice.catch(() => null)
    window.__cgInstallEvent = null
    setEvt(null)
    return choice?.outcome === 'accepted'
  }
  return [!!evt, install]
}

export function useInstallPrompt() {
  const { state, dispatch } = useStore()
  const [timeUp, setTimeUp] = useState(false)
  const [canInstall, install] = useInstallEvent()
  const engaged = Object.keys(state.rsvp).length > 0
  const [openedAt] = useState(() => Date.now())
  const snoozed = state.installDismissed && openedAt - state.installDismissed < SNOOZE_MS
  const eligible = isPhone() && !isInstalled() && !snoozed && !state.installed

  useEffect(() => {
    if (!eligible) return
    const t = setTimeout(() => setTimeUp(true), engaged ? 1500 : WAIT_MS)
    return () => clearTimeout(t)
  }, [eligible, engaged])

  return {
    show: eligible && timeUp,
    ios: isIOS(),
    canInstall,
    install: async () => { if (await install()) dispatch({ type: 'INSTALLED' }) },
    dismiss: () => dispatch({ type: 'INSTALL_DISMISS', at: Date.now() }),
  }
}

