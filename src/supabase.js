// The address and key for the database (Supabase). Used by eventsApi.js and goingApi.js.
//
// Both of these are PUBLIC on purpose. The database rules decide what visitors can do.
// Never put a secret key (sb_secret_... or service_role) or the database password in this code.
export const SUPABASE_URL = 'https://qrttxgjpbypqvkvctzyy.supabase.co'
export const SUPABASE_KEY = 'sb_publishable_NUrqhY4_vt_ah9qP-YIt3w_DHaraVjM'

export const WAIT_MS = 8000 // stop waiting for an answer after 8 seconds
