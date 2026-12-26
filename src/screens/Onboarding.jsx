// Welcome screen + sign in.
// DEMO: sign-in only checks that the email ends in @csus.edu. Nothing is verified or sent anywhere yet.
import { useState } from 'react'
import { Trash2, Plus, GraduationCap, Megaphone, FlaskConical } from 'lucide-react'
import { INTERESTS } from '../data'
import { bridgeDataUri, currentTheme } from '../brandArt'
import { Chip, TopBar } from '../components'
import { useNav } from '../nav'
import { useStore } from '../store'
import { uid } from '../utils'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// TEMPORARY: lets people in without an account until the real sign-in (back end) is ready.
// Change to false to take every "Skip sign in" button away. The back end still has to do the real locking.
const SKIP_SIGN_IN = true

// The little floating bubbles on the welcome page
const GREETINGS = [['👋', 'Hello!'], ['💛', 'Welcome'], ['🎓', 'Sac State events for students']]

// ----- First screen: sign in (or skip it, for now) -----
export function Welcome() {
  const nav = useNav()
  const { dispatch } = useStore()

  return (
    <div className="onboard">
      <div className="onboard-hero">
        <div className="hero-art" aria-hidden="true">
          <div className="hero-logo">
            <img src={bridgeDataUri({ theme: currentTheme() })} width={128} height={128} alt="" className="hero-bridge" />
          </div>
          {GREETINGS.map(([icon, text], i) => (
            <div key={text} className={`floater floater-${i}`}><span className="floater-icon">{icon}</span><span>{text}</span></div>
          ))}
        </div>
        <div className="hero-brand"><strong>Common Ground</strong><span>Made by Prodigy</span></div>
        <h1>Campus events.<br />People to go with.</h1>
        <p>Everything happening at Sac State in one place, plus a comfortable way to meet people, even if you show up alone.</p>
        <button className="btn btn-gold btn-lg" onClick={() => { nav.tab('home'); dispatch({ type: 'WELCOMED' }); nav.push('signin', {}) }}>Sign in</button>
        {SKIP_SIGN_IN && (
          <>
            <button className="btn btn-ghost-light" onClick={() => { nav.tab('home'); dispatch({ type: 'WELCOMED' }) }}>Skip sign in for now</button>
            <p className="small muted-light">Skipping is only here while we're testing · People shown are samples</p>
          </>
        )}
      </div>
    </div>
  )
}

// ----- Sign in: only shows up when you try something that needs it -----
export default function SignIn({ role: startRole, reason, then }) {
  const nav = useNav()
  const { dispatch, showToast } = useStore()
  const [role, setRole] = useState(startRole || null)
  const [step, setStep] = useState(startRole ? 1 : 0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [org, setOrg] = useState('')
  const [interests, setInterests] = useState([])
  const [busy, setBusy] = useState([])

  const emailOk = /@csus\.edu$/i.test(email.trim())
  const toggle = (id) => setInterests((x) => (x.includes(id) ? x.filter((i) => i !== id) : [...x, id]))
  const finish = () => {
    dispatch({
      type: 'SIGN_UP',
      user: {
        name: name.trim(), email: email.trim(), role, org: org.trim(),
        interests: interests.length ? interests : INTERESTS.map((i) => i.id).slice(0, 3),
        busy,
      },
    })
    dispatch({ type: 'WELCOMED' })
    nav.pop()
    showToast(`Welcome, ${name.trim()} ✓`)
    if (then) setTimeout(then, 50)
  }
  const isOrg = role === 'organizer'
  const total = isOrg ? 1 : 3

  return (
    <div className="screen">
      <TopBar title="Sign in" />
      {reason && <div className="note">🔒 {reason}</div>}

      {step === 0 && (
        <div className="onboard-step flat">
          <h2>How will you use it?</h2>
          <p className="muted">Use your Sac State email to RSVP, meet people or post events.</p>
          <button className="card role" onClick={() => { setRole('student'); setStep(1) }}>
            <GraduationCap size={28} />
            <span><strong>I'm a student</strong><span>RSVP, find people to go with, chat</span></span>
          </button>
          <button className="card role" onClick={() => { setRole('organizer'); setStep(1) }}>
            <Megaphone size={28} />
            <span><strong>I run a club or event</strong><span>Post events for your club, ASI or department</span></span>
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="onboard-step flat">
          <Progress step={1} total={total} />
          <h2>{isOrg ? 'Organizer sign in' : 'Who are you?'}</h2>
          <p className="muted">{isOrg ? 'Post events for your club, ASI or department.' : 'Only your first name is ever shown to other students.'}</p>
          <div className="test-login">
            <FlaskConical size={18} />
            <span><b>Demo sign-in.</b> Type your first name, then use <b>test@csus.edu</b> as the email. Nothing is verified or sent anywhere yet.</span>
            {email !== 'test@csus.edu' && <button className="link" onClick={() => setEmail('test@csus.edu')}>Fill it in</button>}
          </div>
          <label className="field">
            <span>First name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Eli" />
          </label>
          <label className="field">
            <span>Sac State email</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@csus.edu" inputMode="email" />
            {email && !emailOk && <small className="error">Use an @csus.edu email. For the demo, test@csus.edu works.</small>}
          </label>
          {isOrg && (
            <label className="field">
              <span>Club or organization</span>
              <input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="e.g. ACM Sac State" />
            </label>
          )}
          <button className="btn btn-primary btn-lg" disabled={!name.trim() || !emailOk || (isOrg && !org.trim())}
            onClick={() => (isOrg ? finish() : setStep(2))}>
            {isOrg ? 'Sign in' : 'Continue'}
          </button>
          {(!name.trim() || !emailOk || (isOrg && !org.trim())) && (
            <p className="btn-hint">To continue: {[!name.trim() && 'type your first name', !emailOk && 'use an @csus.edu email (test@csus.edu works)', isOrg && !org.trim() && 'add your club'].filter(Boolean).join(', ')}.</p>
          )}
        </div>
      )}

      {SKIP_SIGN_IN && step < 2 && <button className="btn btn-ghost" onClick={nav.pop}>Skip sign in for now</button>}

      {step === 2 && (
        <div className="onboard-step flat">
          <Progress step={2} total={3} />
          <h2>What are you into?</h2>
          <p className="muted">Pick a few. We'll show you events and people that match.</p>
          <div className="chips-wrap">
            {INTERESTS.map((i) => (
              <Chip key={i.id} active={interests.includes(i.id)} onClick={() => toggle(i.id)}>{i.emoji} {i.label}</Chip>
            ))}
          </div>
          <button className="btn btn-primary btn-lg" disabled={interests.length === 0} onClick={() => setStep(3)}>
            {interests.length ? `Continue with ${interests.length}` : 'Pick at least one'}
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="onboard-step flat">
          <Progress step={3} total={3} />
          <h2>When are you busy?</h2>
          <p className="muted">Optional. Add your classes or work, and every event shows whether it fits your day. Stays on your phone.</p>
          <BusyEditor busy={busy} setBusy={setBusy} />
          <button className="btn btn-primary btn-lg" onClick={finish}>{busy.length ? 'Finish' : 'Skip for now'}</button>
        </div>
      )}
    </div>
  )
}

function Progress({ step, total }) {
  return (
    <div className="progress" aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => <span key={n} className={n <= step ? 'on' : ''} />)}
    </div>
  )
}

export function BusyEditor({ busy, setBusy }) {
  const update = (id, patch) => setBusy((b) => b.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  return (
    <div className="busy-list">
      {busy.map((b) => (
        <div key={b.id} className="card busy">
          <div className="busy-row">
            <input className="busy-label" value={b.label} onChange={(e) => update(b.id, { label: e.target.value })} aria-label="Label" />
            <button className="icon-btn" onClick={() => setBusy((x) => x.filter((y) => y.id !== b.id))} aria-label="Remove"><Trash2 size={18} /></button>
          </div>
          <div className="days">
            {DAYS.map((d, i) => (
              <button key={d} className={`day ${b.days.includes(i) ? 'on' : ''}`}
                onClick={() => update(b.id, { days: b.days.includes(i) ? b.days.filter((x) => x !== i) : [...b.days, i] })}>
                {d[0]}
              </button>
            ))}
          </div>
          <div className="busy-time">
            <input type="time" value={b.start} onChange={(e) => update(b.id, { start: e.target.value })} aria-label="Start" />
            <span className="muted">to</span>
            <input type="time" value={b.end} onChange={(e) => update(b.id, { end: e.target.value })} aria-label="End" />
          </div>
          {b.end <= b.start && <small className="error">The end time has to be after the start time.</small>}
          {b.days.length === 0 && <small className="error">Pick at least one day.</small>}
        </div>
      ))}
      <button className="btn btn-outline" onClick={() => setBusy((b) => [...b, { id: uid(), label: 'Class', days: [1], start: '09:00', end: '12:00' }])}>
        <Plus size={16} /> Add class or work time
      </button>
    </div>
  )
}
