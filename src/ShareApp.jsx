// The "Share app" button (Home and Profile). The sharing itself is in share.js.
import { Share2 } from 'lucide-react'
import { shareApp } from './share'
import { useStore } from './store'

export function ShareAppButton({ className = 'btn btn-outline' }) {
  const { showToast } = useStore()
  const go = async () => { if (await shareApp() === 'copied') showToast('Link copied. Paste it to a friend ✓') }
  return <button className={className} onClick={go}><Share2 size={16} /> Share app</button>
}
