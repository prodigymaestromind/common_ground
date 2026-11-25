// "Add to Home Screen" card, plus the same steps for the How it works page.
import { Download, Share, X } from 'lucide-react'
import { isIOS } from './installCore'

// The iPhone Share icon, so people know what to look for
const ShareIcon = () => <Share size={16} className="share-ico" aria-label="Share" />

export function InstallSteps({ ios = isIOS(), canInstall, install }) {
  if (canInstall) return <button className="btn btn-sm btn-gold" onClick={install}><Download size={16} /> Install app</button>
  if (ios) return <span>Tap <ShareIcon /> <b>Share</b>, then <b>Add to Home Screen</b>.</span>
  return <span>Open the browser menu <b>⋮</b>, then <b>Add to Home screen</b> (or <b>Install app</b>).</span>
}

export function InstallPrompt({ prompt }) {
  return (
    <div className="fb-nudge install-card" role="dialog" aria-label="Add to Home Screen">
      <img src={`${import.meta.env.BASE_URL}apple-touch-icon.png`} alt="" width="40" height="40" className="install-ico" />
      <div>
        <strong>Get Common Ground on your Home Screen</strong>
        <InstallSteps ios={prompt.ios} canInstall={prompt.canInstall} install={prompt.install} />
      </div>
      <button className="icon-btn" onClick={prompt.dismiss} aria-label="Not now"><X size={18} /></button>
    </div>
  )
}
