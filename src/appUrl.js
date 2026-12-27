// The app's own address, worked out from wherever it's running. So the same code works at:
//   https://commonground.madebyprodigy.com/                  (the real address)
//   https://prodigymaestromind.github.io/common_ground/      (the old one)
//   http://localhost:5173/                                   (npm run dev on your Mac)
export const APP_URL = new URL(import.meta.env.BASE_URL, window.location.origin + window.location.pathname).href
