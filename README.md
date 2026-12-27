# Common Ground

**Campus events. People to go with.** Built for Capital Hacks 5.0 at Sacramento State.

Live demo: https://commonground.madebyprodigy.com/ (works best on a phone)

## The problem
Our interviews with Sac State students turned up three things:
1. **Event info is scattered** across Instagram, emails, posters, and friends.
2. **Finding an event isn't the same as going.** Class, work, commuting, cost, and parking get in the way.
3. **Walking in alone is the hardest part.** Everyone else seems to arrive in groups.

## What Common Ground does
- **Real Sac State events:** about a month of events from the public Sac State Events calendar (events.csus.edu), each linked to its official page. Online and off-campus events are labelled; staff meetings and holidays are left out. Today's events stay listed until midnight, even after they end.
- **Happening now first:** if nothing is live, the Now tab is simply empty.
- **Fits my day:** add your class/work blocks once, and every event shows ✓ fits or ⚠ conflicts.
- **Map, directions, calendar:** tap an event's location to see it on the campus map, open Apple/Google Maps, or add it to your calendar.
- **Go with someone:** turn on "open to company" at an event to see others who did too, then say hi or send a meet-up invite.
- **Solo group chat:** at a live event, join a chat of people who also came alone.
- **Stay in touch:** swap Instagram/Discord/Snapchat, shared only if both people say yes.
- **Scan a flyer:** organizers can snap a poster and OCR fills in the event form.
- **Multi-day events keep daily hours:** a gallery show that runs Tue–Fri, 12–4pm is only "live" during those hours.
- **For you:** one switch on Home to only see events that match your interests.
- **How it works:** a short help page (Profile, Home and the desktop sidebar), plus Undo for block, leave and delete, and the browser's Back button works.
- **Built to put the phone down:** the feed ends. No likes, followers, or infinite scroll.

## What's real vs. demo (honest status)
- ✅ **Real:** the events, times, places and links (a snapshot of the Sac State calendar, Nov 2026), the map, directions, add-to-calendar, "fits my day", and the feedback form.
- 🧪 **Demo:** the students you can meet, and all chat replies, invite answers and "stay in touch" answers. The app marks these with a **Demo** tag.
- 🧪 **Demo:** sign-in only checks that the email ends in @csus.edu. Nothing is verified or sent anywhere. To try it: your first name + **test@csus.edu**.
- 🧪 **Demo:** only the events and the "I'm going" counts are in the database. Accounts, chats and posted events are saved only in your browser, so other people can't see them.
- Next step: real accounts and event chats, on Supabase.

## Code map
- `src/winterBreak.js`: the dates for the winter break note. Change them once a year.
- `src/appUrl.js`: works out the app's own address, so it runs at any address.
- `src/time.js`: Sacramento time. The app always shows campus time, wherever the phone is.
- `src/share.js`, `src/ShareApp.jsx`: the share buttons. A shared event link looks like `?event=ID`.
- `src/supabase.js`: the database address and public key.
- `src/goingApi.js`: the real "I'm going" counter. Counts browsers with a random ID, no names.
- `src/eventsApi.js`: gets the events from the Supabase `events` table (view only). If it can't, the app keeps the saved copy in `src/realEvents.js`.
- `src/realEvents.js`: the real Sac State events. Nothing made up lives here. Made by `scripts/update-events.mjs`, so don't edit it by hand.
- **Refreshing the events:** download the calendar files into `events-feed/` (steps in `events-feed/README.md`), run `npm run events`, check the app, push. `scripts/curated.json` holds hand-written details for a few events.
- `src/demo.js`: **everything** made up (sample students, automatic replies, placeholder handles). This is the file real accounts will replace.
- `src/data.js`: interests and option lists. `src/places.js`: campus buildings and map coordinates.
- `src/store.jsx`: app state, saved in the browser. `src/hooks.jsx`, `src/nav.js`, `src/components.jsx`: shared pieces.
- `src/screens/`: one file per screen.
- `EVENTS_UPDATED` in `src/realEvents.js`: the date shown in the app as "events updated". The refresh script sets it.
- Version: bump `"version"` in `package.json` (shown in the app). Patch = fixes, minor = new feature, major = relaunch.

## Logo and app icon

The logo is a bridge over the river (inspired by the Guy West Bridge): people meeting halfway. It's drawn once in `src/brandArt.js`.
Holiday looks switch on and off by date: Thanksgiving (Nov 15 to Thanksgiving Day: autumn trees, falling leaves, a Thanksgiving-week greeting) and Christmas (the day after Thanksgiving to Jan 1: lights, snow). Anyone can turn the snow and leaves off under "Holiday effects" in Profile or How it works. Preview a look any day with `?theme=thanksgiving`, `?theme=christmas` or `?theme=none` at the end of the address.
Saving the site to a phone's Home Screen gives the bridge icon and opens it full screen like an app.
On phones, a small card offers "Add to Home Screen" (iPhone steps, or a one-tap Install button on Android) after someone's first Save / I'm going, or after a minute of browsing. Closing it hides it for 3 weeks; the same steps are on the How it works page.
After changing the drawing, run `npm run icons` to remake the files in `public/` (needs `rsvg-convert`).

## Run locally
```
npm install
npm run dev
```

## Data
Events come from the public **Sac State Events** calendar (events.csus.edu, Trumba iCalendar export, Nov 2026), and each one links back to its official page. The students shown are sample data.
