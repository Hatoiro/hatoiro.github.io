// ------------------------------------------------------------
// 英語版の My room（/en/room/）で、物をタップしたときに出る文言。room.ts の英語版。
// ------------------------------------------------------------
import { podcast, instagram, featuredWork, works, lab } from './site.en';
import type { Panel } from './room';

type Ep = { title: string; published: string; url: string };
type Link = { label: string; href: string; primary?: boolean };
const L = (label: string, href: string, primary = false): Link => ({ label, href, primary });

export function roomPanelsEn(latest?: Ep): Record<string, Panel> {
  const latestItem = latest ? [{ t: latest.title, s: `Latest episode · ${latest.published.slice(0, 10).replaceAll('-', '.')} · in Japanese` }] : [];
  return {
  welcome: { kicker: 'Welcome', title: 'Welcome to\nHaruto’s room.', body: 'Tap anything that glows to open the story behind it. Drag to turn the room, and scroll or pinch to move closer.', items: [], links: [L('See everything on the hub', '/en/')] },
  mic: { kicker: 'Desk — microphone', title: podcast.name, body: podcast.about, items: latestItem,
    links: [L('Watch on YouTube', latest?.url ?? podcast.youtube, true), ...(podcast.apple ? [L('Listen on Apple Podcasts', podcast.apple)] : []), ...(podcast.spotify ? [L('Listen on Spotify', podcast.spotify)] : []), L('All episodes', '/en/studyroom/')] },
  camera: { kicker: 'Cabinet — Nikon F3 / Canon EOS R', title: 'Darkroom', body: 'A Nikon F3 for film and a Canon EOS R for digital. With old lenses on, I shoot Tokyo, Paris and Nairobi.', items: [{ t: 'Nikon F3', s: 'Film' }, { t: 'Canon EOS R', s: 'Digital · with old lenses' }],
    links: [L('See the photos in the Darkroom', '/en/darkroom/', true), ...(instagram.url ? [L(`Instagram @${instagram.handle}`, instagram.url)] : [])] },
  turntable: { kicker: 'Cabinet — turntable', title: 'Now spinning', body: 'The turntable on the cabinet. What’s spinning right now —', items: [{ t: 'Kiss All the Time, Disco Occasionally', s: 'Harry Styles' }], links: [] },
  pc: { kicker: 'Desk — MacBook', title: 'Lab room', body: 'What I’m building on the laptop on my desk.', items: [{ t: featuredWork.title, s: 'Live' }, ...works.filter((w) => w.kind !== 'Video' || w.youtube).map((w) => ({ t: w.title, s: [w.kind, w.year].filter(Boolean).join(' · ') })), ...lab.map((w) => ({ t: w.title, s: w.note }))],
    links: [L(`Board ${featuredWork.title}`, featuredWork.url!, true), L('Use Lecture Tracker', 'https://hatoiro.github.io/lecture-tracker/'), L('Get Movie Dictation', 'https://chromewebstore.google.com/detail/dhkoeeomdpfeflphckminkpianknockl'), L('Go to the Lab room', '/en/#lab')] },
  guitar: { kicker: 'Corner — guitars', title: 'Music', body: 'A Les Paul–style electric (blue) and a Yamaha acoustic (brown).', items: [], links: [] },
  piano: { kicker: 'Left wall — Yamaha upright', title: 'Piano & Records', body: 'A compact Yamaha upright. I don’t play it much these days, so the top has become a home for records and a globe.', items: [{ t: 'Harry Styles' }, { t: 'SZA' }], links: [] },
  map: { kicker: 'Wall — world map', title: 'Journeys', body: 'Pins in the places I went to learn.', items: [{ t: 'Paris — Spring 2026', s: 'EU affairs at the Sciences Po Spring School' }, { t: 'Nairobi — Autumn 2026', s: 'To see the local economy and mobile money' }, { t: 'Tokyo', s: 'Home' }], links: [L('The Kenya journey', '/en/darkroom/2026_kenya/', true), L('The Paris journey', '/en/darkroom/2026_paris/'), L('Go to the Map room', '/en/#map')] },
  racket: { kicker: 'Wall — racket', title: 'Tennis', body: 'It hangs above the piano, next to the map. I play with the ALLDC tennis club.', items: [], links: [] },
  globe: { kicker: 'Piano top — globe', title: 'Next', body: 'Where to next?', items: [], links: [] },
  clock: { kicker: 'Wall — clock', title: '', body: 'The clock on the wall shows the time in Tokyo right now.', items: [], links: [] },
  books: { kicker: 'Shelf — books', title: 'Archive room', body: 'The bookshelf is my chronicle. The real one goes up to the ceiling — I cut it down so you can see the room.', items: [{ t: '2022', s: 'Entered Kaisei High School · Summer school at Choate Rosemary Hall' }, { t: '2025', s: 'Entered the University of Tokyo · Began interning at HIRAC FUND' }, { t: '2026', s: 'Paris, Nairobi, QUIET FLIGHT, Lecture Tracker, Movie Dictation' }], links: [L('Open the chronicle', '/en/#archive', true), L('Front room', '/en/front-room/')] },
  window: { kicker: 'Window — Tokyo', title: 'Now', body: 'Outside the window, it’s Tokyo right now. What I’m working on these days.', items: [{ t: 'Studying', s: 'The University of Tokyo · Economics (2nd year)' }, { t: 'Building', s: 'Mita Kasuga Shrine 3D' }, ...(latest ? [{ t: 'Latest episode', s: latest.title }] : [])], links: [] },
  door: { kicker: 'Door', title: 'Leave the room', body: 'Go back to the hub and see everything at a glance.', items: [], links: [L('Back to the hub', '/en/', true), L('Front room', '/en/front-room/')] },
  };
}

export const namesEn = { mic: 'Microphone', camera: 'Camera', turntable: 'Turntable', pc: 'Laptop', guitar: 'Guitars', piano: 'Piano & records', map: 'World map', racket: 'Racket', globe: 'Globe', clock: 'Clock', books: 'Bookshelf', window: 'Window', door: 'Door' };
