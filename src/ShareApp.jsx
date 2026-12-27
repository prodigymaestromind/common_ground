// The share buttons: "Share app" (Home and Profile) and "Share with a friend" (event pages).
// The sharing itself is in share.js.
import { useEffect, useRef, useState } from 'react'
import { Check, Share2 } from 'lucide-react'
import { shareApp, shareEvent } from './share'

// On laptops with no share menu, the link gets copied. The button itself then says
// "Link copied!" for 2 seconds, so the message is right where you clicked.
function ShareButton({ onShare, className, children }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const go = async () => {
    if (await onShare() !== 'copied') return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button className={`${className} share-link ${copied ? 'copied' : ''}`} onClick={go}>
      {/* both labels are always there, so the button never changes size */}
      <span className="share-label" aria-hidden={copied}><Share2 size={16} /> {children}</span>
      <span className="share-done" role="status">{copied && <><Check size={16} strokeWidth={3} /> Link copied!</>}</span>
    </button>
  )
}

export const ShareAppButton = ({ className = 'btn btn-outline' }) => (
  <ShareButton className={className} onShare={shareApp}>Share app</ShareButton>
)

export const ShareEventButton = ({ event }) => (
  <ShareButton className={`btn btn-outline ${event.online ? '' : 'wide'}`} onShare={() => shareEvent(event)}>
    {event.online ? 'Share' : 'Share with a friend'}
  </ShareButton>
)
