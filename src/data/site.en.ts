// ------------------------------------------------------------
// 英語版（/en/）の文言。src/data/site.ts と同じ形で、中身だけ英語。
// 日本語版を書き換えたら、ここも合わせて直す。
// ------------------------------------------------------------
import type { Issue, Work, Journey } from './site';
export { draft, instagram, currentIssue } from './site';
import { socials as ja, podcast as podJa } from './site';

export const shareDescription = 'Portfolio of Haruto Ishiguro (石黒晴翔) — VC analyst intern, UTokyo economics student, podcaster and photographer.';

export const profile = {
  nameJa: '石黒晴翔',
  nameEn: 'Haruto Ishiguro',
  nameKana: 'いしぐろ はると',
  headline: 'VC | Analyst | UTokyo student',
  location: 'Tokyo, Japan',
  intro: "I study economics at the University of Tokyo, work in startup investing, host a podcast, take photographs and build apps. This site is the archive of all of it.",
};

// SNS — 日本語版と同じ。表示名だけ英語に
export const socials = ja.map((s) => (s.name === 'Facebook' ? { ...s, handle: 'Haruto Ishiguro' } : s));

export const podcast = {
  ...podJa,
  about: 'A low-key podcast, about 30 minutes an episode, where I sit down with interesting friends and ask about their lives. Episodes are in Japanese, on YouTube, Spotify and Apple Podcasts.',
};

// ---------- 年譜 ----------
export const issues: Issue[] = [
  {
    id: 'pre', tab: '–2024', big: '’24', kicker: 'Back issues · –2024', theme: 'How it started.', tone: '#3E3A34',
    lines: [
      { k: 'Kaisei', v: 'Entered Kaisei High School' },
      { k: 'Summer school', v: 'Studied economics at Choate Rosemary Hall' },
    ],
    entries: [
      { m: '2022.04', tag: 'Education', title: 'Entered Kaisei High School' },
      { m: '2022 Summer', tag: 'Education', title: 'Choate Rosemary Hall', body: 'Studied economics at a summer school in the US.' },
    ],
  },
  {
    id: '2025', tab: '2025', big: '2025', kicker: 'Issue 2025', theme: 'Into UTokyo. Into venture capital.', tone: '#2E3136',
    lines: [
      { k: 'Graduation', v: 'Graduated from Kaisei High School' },
      { k: 'University', v: 'Entered the University of Tokyo' },
      { k: 'Venture capital', v: 'Started as an intern at HIRAC FUND' },
    ],
    entries: [
      { m: '03', tag: 'Education', title: 'Graduated from Kaisei High School' },
      { m: '04', tag: 'Education', title: 'Entered the University of Tokyo', body: 'Started studying economics.' },
      { m: '04', tag: 'Work', title: 'Began interning at HIRAC FUND', body: 'Joined Money Forward Venture Partners as an assistant, in the middle of startup investing.' },
      { m: '06–07', tag: 'Writing', title: 'Started the “Report Deep Dive” series on note', href: '/reading-room/', body: 'Reading reports from global financial institutions and digging into one question each. #1 Goldman Sachs (the value of gold), #2 J.P. Morgan (de-dollarization), #3 Morgan Stanley (the tariff war).' },
    ],
  },
  {
    id: '2026', tab: '2026 NOW', big: '2026', kicker: 'Issue 2026 · Now', theme: 'The year I went out and started making things.', tone: '#26221E',
    lines: [
      { k: 'Podcast', v: 'noisystudyroom — unhurried talks with friends on work, life, and the space between' },
      { k: 'Photographs', v: 'Tokyo, Paris, Kenya — seen through old glass' },
      { k: 'Journeys', v: 'From EU policy at Sciences Po to mobile money in Kenya' },
      { k: 'Works', v: 'QUIET FLIGHT, Lecture Tracker & Movie Dictation — tools I wished existed, so I built them' },
    ],
    entries: [
      { m: '02–03', tag: 'Journey', title: 'Sciences Po, Paris', roll: '2026_paris', body: 'EU affairs at the Spring School — the EU economy and logistics.' },
      { m: '04', tag: 'Education', title: 'Second year at UTokyo' },
      { m: '09', tag: 'Journey', title: 'Kenya Study Tour', roll: '2026_kenya', body: 'Went to see the local economy and mobile money up close.' },
      { m: '11', tag: 'Work', title: 'Launched QUIET FLIGHT', href: 'https://hatoiro.github.io/quiet-flight/', body: 'A focus app that flies you between the world’s airports.' },
      { m: '11–', tag: 'Writing', title: 'Restarted the “Report Deep Dive” series', href: '/reading-room/', body: 'Back after a year and four months. #4 the Draghi report (EU), #5 Safaricom’s results (mobile money in Kenya), #6 special: the yardsticks of “culture” and “rights”, #7 Buffett’s shareholder letters.' },
      { m: '12', tag: 'Work', title: 'Launched Lecture Tracker (with a translation beta)', href: 'https://hatoiro.github.io/lecture-tracker/', body: 'An app that listens to a lecture and follows the slide the teacher is on. Transcription runs in the browser, and anyone can use it as is. A beta for international students adds translations and a bilingual glossary.' },
      { m: '12', tag: 'Work', title: 'Launched Movie Dictation', href: 'https://chromewebstore.google.com/detail/dhkoeeomdpfeflphckminkpianknockl', body: 'A Chrome extension for fill-in-the-blank dictation with English subtitles, now on the Chrome Web Store.' },
      { m: '12', tag: 'Work', title: 'Launched AI Speaking Examiner (beta)', href: 'https://hatoiro.github.io/ai-speaking-examiner/', body: 'A mock speaking test for IELTS, Eiken and TOEFL — the real format, with an AI examiner.' },
      { m: '12', tag: 'Media', title: 'On TV Asahi’s “Wide! Scramble”', short: 'On TV: Wide! Scramble', body: 'In a street interview on summing up 2026 in four kanji, I chose 毎日全力 — all in, every day — and talked about going to Kenya to see it from an economic point of view.', href: '/front-room/#media' },
    ],
  },
];

// ---------- 作品 ----------
export const featuredWork: Work = {
  title: 'QUIET FLIGHT', kind: 'Web app', year: '2026', page: 'quiet-flight',
  body: 'A focus timer that flies you to the world’s airports. Pick a destination on the departure board, take your boarding pass, and take off.',
  url: 'https://hatoiro.github.io/quiet-flight/',
  cta: 'Board',
  images: 'quiet-flight',
};
export const works: Work[] = [
  { title: 'Lecture Tracker', kind: 'Web app', year: '2026', body: 'An app that listens to a lecture and follows the slide the teacher is explaining. Transcription runs inside the browser, and no audio leaves your computer.', url: 'https://hatoiro.github.io/lecture-tracker/', cta: 'Try it', images: 'lecture-tracker', page: 'lecture-tracker' },
  { title: 'Lecture Tracker for International Students (β)', kind: 'Web app', year: '2026', body: 'For international students taking lectures in Japanese. Adds a translation (English, Chinese, Korean, Vietnamese and more) under the live transcript and to the technical terms on the slides, and saves bilingual notes after class. Translation runs on your own computer.', url: 'https://hatoiro.github.io/lecture-tracker/?for=intl', cta: 'Try it', images: 'lecture-tracker-intl', page: 'lecture-tracker#intl' },
  { title: 'Movie Dictation', kind: 'Chrome extension', year: '2026', body: 'Fill-in-the-blank dictation with the English subtitles on YouTube, Netflix and Prime Video. It pauses after every line so you can type what you heard, then shows a Japanese translation and the meanings of hard words.', url: 'https://chromewebstore.google.com/detail/dhkoeeomdpfeflphckminkpianknockl', cta: 'Add to Chrome', images: 'movie-dictation', color: '#1C2433', page: 'movie-dictation' },
  { title: 'AI Speaking Examiner', kind: 'Web app', year: '2026', body: 'A mock speaking test for IELTS, Eiken (Grade 2 and Pre-1) and TOEFL. You talk with an AI examiner, by voice only, in the real test format — then get scored against the exam’s own criteria.', url: 'https://hatoiro.github.io/ai-speaking-examiner/', cta: 'Take a mock test', images: 'speaking-examiner', page: 'speaking-examiner' },
  { title: 'JARVIS', kind: 'Local AI', year: '2026', body: 'My own voice assistant, running entirely on one MacBook Pro. Say “Hey Jarvis” and it answers out loud — the weather, my calendar, quick lookups, timers and music. I can talk to it from my iPhone or Apple Watch too. Free and fully local: no outside AI services.', images: 'jarvis', color: '#0D0D0C', page: 'jarvis' },
  { title: 'Mita Kasuga Shrine Grand Festival 2026', kind: 'Video', year: '2026', body: 'A film of the grand festival held once every three years at Mita Kasuga Shrine. Shot in pouring rain, trying to be both a faithful record and something beautiful to watch.', youtube: 'https://youtu.be/F0lGEvlRDMo' },
  { title: 'HIRAC FUND Website Renewal', kind: 'Website', year: '2026.04 — 06', body: 'Led the renewal of the corporate website, connecting design, the back office and requests from across the firm, and coordinating several teams.', url: 'https://www.hirac.co.jp/', cta: 'Visit the site', images: 'hirac-hp', color: '#14213D' },
  { title: 'HIRAC FUND Member Interviews', kind: 'Writing', year: '2026.08 —', body: 'Interviewing the people at HIRAC FUND and writing their profiles.', images: 'hirac-blog', color: '#2B2B29' },
  { title: 'Mita Kasuga Shrine Grand Festival 2023', kind: 'Video', year: '2023', body: 'The festival three years earlier, in the summer heat — my first time filming and editing a long video.', youtube: 'https://www.youtube.com/watch?v=mlkUUPkw58c' },
  { title: 'Sports Day Pamphlet, Blue Team', kind: 'Print', year: '2024', body: 'The pamphlet I made for my team, the Blue Team, at Kaisei’s sports day.', images: 'aogumi-pamphlet', color: '#1F3E8C' },
];
export const lab: { title: string; note: string; status: string; images?: string }[] = [
  { title: 'Mita Kasuga Shrine 3D', note: 'A site where you walk the shrine grounds and pay a visit', status: 'In progress', images: 'kasuga-3d' },
  { title: 'Robi × AI', note: 'Giving a robot I built a mind of its own', status: 'Concept' },
];

// ---------- 旅のページ ----------
export const journeys: Record<string, Journey> = {
  '2026_kenya': {
    title: 'Kenya',
    place: 'Nairobi · Kisumu · Nandi · Amboseli · Mombasa',
    period: '2026.09.11 — 09.19',
    context: 'A study tour on the economy and mobile money. We travelled through cities and the countryside, and visited a primary school in a Maasai village, a tea factory and a coffee farm.',
    learnings: [
      {
        t: 'A country that pays people, not cash registers',
        items: [
          'M-Pesa wasn’t born as a way to pay shops. It began as a personal account for sending money home from the city. Japan’s PayPay spread by signing up merchants; M-Pesa assumed everyone has an account and added shops later.',
          'Send money to a person and the sender pays a fee; pay a shop’s number and the customer pays nothing. Even the fee structure shows its origins as a personal account.',
          'In a Maasai village, I paid the chief for crafts through M-Pesa. Because anyone can receive money without signing up as a merchant, mobile money reached places that have no bank branch.',
          'Even so, about one in ten adults still has no access to formal finance. I came to see Kenya not as “ahead of Japan” but as a country that took a different road and went a long way.',
        ],
      },
      {
        t: 'How to look at an economy',
        items: [
          'The economic and financial infrastructure Japan takes for granted is not a given elsewhere.',
          'You can’t understand how mobile money spread from the technology alone — you have to look at daily life, access to finance, business habits and how the economy works.',
          'To understand an economy, statistics and papers aren’t enough. You have to see how people actually live and behave, and how the institutions work, with your own eyes.',
        ],
      },
      {
        t: 'The yardsticks of “culture” and “rights”',
        items: [
          'I ran into moments where a discussion simply stopped at “it’s our culture” or “it’s tradition.” Where respect for culture ends and universal ethics begins — I still don’t have an answer.',
          'People there argued against the same customs in terms of the economy and health. I realised I had only been measuring things with the yardstick of “rights.”',
          'Imposing your values repeats colonialism; brushing off your discomfort as “that’s just how it is” isn’t right either. The long night we spent talking through that discomfort was the highlight of the trip.',
          'Whatever shocked me in Kenya, Japan surely has its own shocks for people looking in from outside — I learned to see my own country that way too.',
          'Almost everywhere we went, we were welcomed with songs and dancing and sent off with hugs. Even when values differ, you can still welcome people from somewhere else.',
        ],
      },
    ],
    reads: ['https://note.com/hatoiro/n/n48abda623184', 'https://note.com/hatoiro/n/ne36aa3697c2e'],
  },
  '2026_paris': {
    title: 'Paris',
    place: 'Sciences Po, Paris',
    period: '2026.02 — 03',
    context: 'Five courses on the EU’s economy and politics at the Sciences Po Spring School. I also visited the European Parliament and travelled to Switzerland, Brussels and London.',
    learnings: [
      {
        t: 'Why the EU can’t take its own medicine',
        items: [
          'The euro was designed on the 1990s view that markets are efficient and governments don’t need to stabilise the economy. Monetary policy fights only inflation, budgets have deficit caps, and industrial policy is mostly competition policy — an old prescription based on an old theory.',
          'A common fiscal capacity is needed but not politically realistic. The second-best option is a “golden rule” that takes investment out of the fiscal limits.',
          'The EU runs the market and the currency, while tax, defence and foreign policy stay with the member states. That tension between “supranational” and “intergovernmental” slows every decision.',
          'Crises push integration forward: during COVID, the EU took on large-scale joint borrowing for the first time.',
        ],
      },
      {
        t: 'Europe up close',
        items: [
          'Watching the interpreters’ booths at the European Parliament, I felt that the cost of uniting while keeping separate languages, budgets and ways of deciding lies at the root of the gap with the US. That cost is also the price of democratic legitimacy.',
          '“Europe” doesn’t stop at the EU’s borders. Switzerland is outside the EU but inside Schengen, and the Eurostar still had an “EU lane” years after Brexit. Even so, for moving people and goods, the single market works.',
        ],
      },
      {
        t: 'What it means for Japan',
        items: [
          'I learned to see an economy not country by country but as a bloc of countries sharing rules and markets.',
          'Japan and the EU are often compared for ageing and slow growth, but the causes differ: in the EU the rules hold investment back, while Japan is free to invest and still doesn’t. Stagnation can’t be explained by institutions alone.',
          'Studying in an international setting let me step back from my own knowledge and assumptions.',
        ],
      },
    ],
    reads: ['https://note.com/hatoiro/n/n9d37e53b9987'],
  },
};

// ---------- ハブの文言 ----------
export const hub = {
  podcastKicker: '● Now playing — Podcast',
  darkroomKicker: '▸ Darkroom — Photographs',
  darkroomLede: 'Shot on a Canon EOS R and a Nikon F3, often through old lenses. The good frames get a red circle.',
  darkroomEmpty: 'Still developing. Rolls from Tokyo, Paris and Nairobi will appear here.',
  instaTitle: 'For everyday frames,\nsee Instagram.',
  instaSoon: 'Account coming soon.',
  mapKicker: 'Journeys',
  mapLede: 'For every place I went: the photographs, and what I thought about there.',
  chronicleKicker: 'Chronicle',
  worksKicker: 'Works — things I made',
  labHead: 'On the bench — in progress and experiments',
  roomKicker: "My room — Haruto's room",
  roomTitle: 'My ',
  roomTitleItalic: 'room',
  roomSub: 'Step into my room and tap an object to open the story behind it.',
  roomCta: 'Enter the room →',
};

// ---------- プロフィール ----------
// The top of the Front room: what a first-time reader should get in 30 seconds
export const brief = {
  now: 'Intern at HIRAC FUND (VC) / Second-year economics student, University of Tokyo',
  summary: 'I go and see things for myself, work out how they work, then build something and put it out there. I keep doing that in three places: venture investing, overseas, and making things.',
  highlights: [
    { k: 'Leading people', period: '2026.04 — 06', t: 'Led the renewal of HIRAC FUND’s corporate website', b: 'As an intern, I led the project across several teams, connecting design, the back office and requests from around the firm.', links: [{ l: 'The live site', u: 'https://www.hirac.co.jp/' }] },
    { k: 'Seeing first-hand', period: '2026.02 / 09', t: 'Studied the EU economy in Paris and saw mobile money in Kenya', b: 'Using M-Pesa in Kenya, I came to read it as a personal account that spread, not a way for shops to take payment. I write up what I learn on note.', links: [{ l: 'What I learned in Kenya', u: '/darkroom/2026_kenya/' }, { l: 'What I learned in Paris', u: '/darkroom/2026_paris/' }, { l: 'Articles', u: '/reading-room/' }] },
    { k: 'Building and shipping', period: '2026.11 — 12', t: 'Built and released four study tools I wished existed', b: 'Starting with almost no programming experience, I built a lecture follower, film dictation, a mock speaking test and a focus timer that anyone can use.', links: [{ l: 'Lecture Tracker', u: '/lab/lecture-tracker/' }, { l: 'Movie Dictation', u: '/lab/movie-dictation/' }, { l: 'AI Speaking Examiner', u: '/lab/speaking-examiner/' }, { l: 'QUIET FLIGHT', u: '/lab/quiet-flight/' }] },
  ],
};
export const experience = [
  { role: 'Assistant (Internship)', org: 'HIRAC FUND | Money Forward Venture Partners, Inc.', period: '2025.04 — Present', place: 'Tokyo, Japan · On-site' },
];
export const education = [
  { school: 'The University of Tokyo', detail: 'Economics · 2nd year', period: '2025.04 — 2029.03 (expected)' },
  { school: 'Sciences Po', detail: 'Spring School, EU affairs', period: '2026.02 — 2026.03' },
  { school: 'Kaisei High School', detail: '', period: '2022.04 — 2025.03' },
  { school: 'Choate Rosemary Hall', detail: 'Summer School, Economics', period: '2022.06 — 2022.08' },
];
export const media: { date: string; outlet: string; title: string; body: string; url?: string; details?: { k: string; v: string }[] }[] = [
  {
    date: 'Dec 2026',
    outlet: 'TV Asahi, “Wide! Scramble” — Pick-up News',
    title: 'My year in four kanji: 毎日全力 — all in, every day',
    body: 'A year-end feature asked people to sum up 2026 in four characters (the winning entry was 船渡多難). I was interviewed on the street as a second-year student at the University of Tokyo.',
    details: [
      { k: 'Question', v: 'How would you sum up this year in four kanji?' },
      { k: 'My answer', v: '毎日全力 — all in, every day (handwritten on a board)' },
      { k: 'What I said', v: 'Worry never really goes away, so I decided to spend the whole year giving every day everything I had.' },
      { k: 'Kenya', v: 'I went to Kenya to see the country from an economic point of view. They also showed a photo I took there.' },
      { k: 'Filmed in', v: 'Bunkyo, Tokyo' },
    ],
  },
];

export const interests = [
  { t: 'Podcast', s: 'noisystudyroom, with friends' },
  { t: 'Photography', s: 'Canon EOS R, Nikon F3, old lenses' },
  { t: 'Tennis', s: 'ALLDC tennis club' },
  { t: 'Making', s: 'Web apps, 3D, AI tools' },
  { t: 'Music', s: 'Guitar, records (Harry Styles, SZA)' },
];
