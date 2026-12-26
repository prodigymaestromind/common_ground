// Light / dark / auto look. "auto" follows the device.
import { useSyncExternalStore } from 'react'

const KEY = 'common-ground-mode'
const device = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set()
let choice = 'auto'
try { choice = localStorage.getItem(KEY) || 'auto' } catch { /* storage off: just use auto */ }

const isDark = () => (choice === 'auto' ? device.matches : choice === 'dark')

// Puts the look on the page. main.jsx calls this before the app draws, so it never flashes the wrong one.
export function applyMode() {
  document.documentElement.dataset.mode = isDark() ? 'dark' : 'light'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark() ? '#1a1d29' : '#e6ebf4')
  listeners.forEach((fn) => fn())
}

export function setMode(next) {
  choice = next
  try { localStorage.setItem(KEY, next) } catch { /* not remembered, still works */ }
  applyMode()
}

device.addEventListener('change', applyMode)

const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }
export const useMode = () => useSyncExternalStore(subscribe, () => choice)
export const useIsDark = () => useSyncExternalStore(subscribe, isDark)
