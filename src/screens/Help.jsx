// How it works: a short guide to the app, always one tap away.
import { MessageSquareHeart, RotateCcw } from 'lucide-react'
import { TopBar } from '../components'
import { useNav } from '../nav'
import { useStore } from '../store'
import { TIPS } from '../tips'
import { InstallSteps } from '../install'
import { isInstalled, useInstallPrompt } from '../installCore'
import { EVENTS_UPDATED } from '../realEvents'
import { APP_VERSION, CREDIT } from '../version'
import { fullDate } from '../utils'

const BASICS = [
  { icon: '🏠', title: 'Home', text: 'What\'s on right now, today and this week. Signed in? Turn on “For you” to only see events that match your interests.' },
  { icon: '🧭', title: 'Explore', text: 'Every upcoming event. Search, filter (free, fits my day, on campus, online) or switch to the campus map.' },
  { icon: '🔖', title: 'Save or “I\'m going”', text: 'Tap the bookmark to save an event for later, or “I\'m going” to plan on it. Both show up in Plans.' },
  { icon: '✓', title: 'Fits my day', text: 'Add your class and work times in your profile, and each event shows whether it fits. Your times are never shown to anyone.' },
  { icon: '📣', title: 'Post an event', text: 'For clubs, ASI and departments. Sign in as an organizer, then add a photo or flyer and the details.' },
]

export default function Help() {
  const nav = useNav()
  const { state, dispatch, showToast } = useStore()
  const prompt = useInstallPrompt()
  return (
    <div className="screen help">
      <TopBar title="How it works" />
      <p className="muted">Common Ground puts Sac State events in one place and helps you find someone to go with.</p>

      <h2 className="section-title">The basics</h2>
      <div className="stack-sm">
        {BASICS.map((b) => (
          <div key={b.title} className="card help-row"><span className="help-icon">{b.icon}</span><div><strong>{b.title}</strong><p>{b.text}</p></div></div>
        ))}
      </div>

      <h2 className="section-title">Meeting people</h2>
      <div className="stack-sm">
        {Object.entries(TIPS).map(([key, t]) => (
          <div key={key} className="card help-row"><span className="help-icon">{t.icon}</span><div><strong>{t.title}</strong>{t.lines.map((l) => <p key={l}>{l}</p>)}</div></div>
        ))}
      </div>

      <h2 className="section-title">Add to Home Screen</h2>
      <div className="card help-row">
        <img src={`${import.meta.env.BASE_URL}apple-touch-icon.png`} alt="" width="36" height="36" className="install-ico" />
        <div>
          {isInstalled() ? <p>You're using the Home Screen app. ✓</p> : (
            <>
              <p>Open Common Ground like an app, full screen, right from your phone.</p>
              <p><strong>iPhone (Safari):</strong> tap <b>Share</b>, then <b>Add to Home Screen</b>.</p>
              <p><strong>Android (Chrome):</strong> tap the menu <b>⋮</b>, then <b>Add to Home screen</b> or <b>Install app</b>.</p>
              {prompt.canInstall && <InstallSteps canInstall install={prompt.install} />}
            </>
          )}
        </div>
      </div>

      <h2 className="section-title">What's real and what's a demo</h2>
      <ul className="privacy">
        <li><b>Real:</b> the events. They come from the Sac State events calendar (student events for about the next month), last updated {fullDate(`${EVENTS_UPDATED}T12:00:00`)}.</li>
        <li><b>Real:</b> the “going” counts. Tapping “I'm going” adds 1 using a random ID for this browser. Your name and email are not sent.</li>
        <li><b>Demo:</b> the people and chat replies are samples, marked with a Demo tag.</li>
        <li>Your saved events, profile and chats stay on this device.</li>
      </ul>

      <label className="toggle-row card">
        <div>
          <strong>Holiday effects</strong>
          <span>Snow at Christmas, falling leaves at Thanksgiving, on the Home screen.</span>
        </div>
        <input type="checkbox" className="switch" checked={state.effects !== false} onChange={(e) => dispatch({ type: 'EFFECTS', value: e.target.checked })} />
      </label>
      <button className="btn btn-outline" onClick={() => { dispatch({ type: 'TIPS_RESET' }); showToast('Tips are back on. They show the first time you use each feature.') }}><RotateCcw size={16} /> Show the tips again</button>
      <button className="btn btn-outline" onClick={nav.feedback}><MessageSquareHeart size={16} /> Give feedback</button>
      <p className="version-tag">Common Ground v{APP_VERSION} · {CREDIT}</p>
    </div>
  )
}
