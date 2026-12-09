// English version of lab.ts (same slugs, same order). Natural English, not a word-for-word translation.
import type { WorkPage } from './lab';

export const workPages: WorkPage[] = [
  {
    slug: 'quiet-flight',
    title: 'QUIET FLIGHT',
    kind: 'Web app',
    year: '2026',
    lead: 'A focus timer that turns a study session into a flight. Pick a destination, board, and work to the view out of the window and the hum of the cabin.',
    images: 'quiet-flight',
    facts: [
      { k: 'Type', v: 'Web app (installable to your home screen)' },
      { k: 'Released', v: 'November 2026' },
      { k: 'Runs on', v: 'The browser on a Mac or iPhone. Once opened, it starts even without a connection' },
      { k: 'Built with', v: 'HTML / CSS / JavaScript, hosted on GitHub Pages' },
    ],
    sections: [
      {
        h: 'The idea',
        p: 'Most focus apps just count down. I wanted sitting down to study to feel like something to look forward to, so each session became a flight. I believe the interface is everything, so that is where most of the time went.',
      },
      {
        h: 'What it does',
        items: [
          'Choose a destination on a split-flap departures board, get an airline-style boarding pass, then take off.',
          'Scheduled flights cover 42 routes from Haneda, with real flight times scaled down to a fifth — about 25 minutes for a domestic hop, two to three hours for the longest route.',
          'Charter flights take you wherever your chosen time can reach; connecting flights follow a fixed route with breaks; “How far can you go?” keeps you hopping onward from wherever you land. Circle the globe and earn 10,000 bonus miles.',
          'Write down a goal before take-off and check your progress when the in-flight meal arrives. If you have to step away suddenly, “Sleep” pauses the flight.',
        ],
      },
      {
        h: 'Details I cared about',
        items: [
          'The view, the gentle sway of the cabin and its sound — enough atmosphere to feel there, never enough to distract.',
          'Nothing on screen overlaps. I left out extras like seat upgrades because they made it feel busy.',
          'It is meant to run beside other tabs, so it is a web app that opens on both a laptop and a phone, and can live in the Dock or on the home screen like a native app.',
        ],
      },
    ],
    links: [
      { label: 'Board', url: 'https://hatoiro.github.io/quiet-flight/' },
      { label: 'GitHub', url: 'https://github.com/Hatoiro/quiet-flight' },
    ],
  },
  {
    slug: 'lecture-tracker',
    title: 'Lecture Tracker',
    kind: 'Web app',
    year: '2026',
    lead: 'An app that listens to a lecture, follows the part of the handout the teacher is talking about — the slide, or the item on a printed outline — and builds a transcript and notes page by page.',
    images: 'lecture-tracker',
    facts: [
      { k: 'Type', v: 'Web app (nothing to install)' },
      { k: 'Released', v: 'December 2026' },
      { k: 'Runs on', v: 'Chrome or Edge on a computer' },
      { k: 'Built with', v: 'Whisper for transcription (transformers.js, WebGPU) and pdf.js for the slides. The earlier desktop version is written in Python' },
    ],
    sections: [
      {
        h: 'The idea',
        p: 'If you lose the thread in class, knowing exactly where the teacher is in the material is often enough to catch up. It is meant as in-class support for students who find lectures hard to hear or hard to follow.',
      },
      {
        h: 'What it does',
        items: [
          'Transcribes the lecture and works out which page is being explained. Each time the page changes, it files what was said under that page.',
          'Works with slides, with text-heavy outlines (tracked heading by heading), with no handout at all (split where the topic changes), and with double periods that use several files.',
          'At the end of class, saves a page-by-page summary of key points and a full transcript as a Markdown note.',
          'Press “Watch the demo” on the setup screen to see it run through a made-up lecture in about a minute.',
        ],
      },
      {
        h: 'Decisions',
        items: [
          'No audio leaves your computer. Recording, transcription and page detection all happen inside the browser.',
          'AI summaries are off by default. Keeping the teacher’s own words, page by page, mattered more than a paraphrase.',
          'Transcription and page detection can be wrong, so it is positioned as a supplement to human support such as note-takers, not a replacement.',
        ],
      },
      {
        h: 'How it was built',
        p: 'I was close to a complete beginner at programming, so I started with the smallest thing that worked: a terminal that printed the transcript and a page number. Then came a dashboard in the browser, and finally a version that runs just by opening a URL. The browser version is a port of the Python logic, checked to give identical results for identical input.',
      },
      {
        id: 'intl',
        h: 'For international students (β)',
        p: 'For students taking lectures in Japanese, it adds a translation under the live transcript — English, Chinese, Korean, Vietnamese and more — and glosses the technical terms on the slides, including short two-character terms like 効用 (utility). After class it saves bilingual notes. Translation uses the browser’s built-in translator and runs on your own computer.',
      },
    ],
    links: [
      { label: 'Try it', url: 'https://hatoiro.github.io/lecture-tracker/' },
      { label: 'For international students (β)', url: 'https://hatoiro.github.io/lecture-tracker/?for=intl' },
      { label: 'GitHub', url: 'https://github.com/Hatoiro/lecture-tracker' },
    ],
  },
  {
    slug: 'movie-dictation',
    title: 'Movie Dictation',
    kind: 'Chrome extension',
    year: '2026',
    lead: 'A Chrome extension for fill-in-the-blank dictation, using the English subtitles on YouTube, Netflix and Prime Video.',
    images: 'movie-dictation',
    facts: [
      { k: 'Type', v: 'Chrome extension' },
      { k: 'Released', v: 'December 2026 (Chrome Web Store)' },
      { k: 'Runs on', v: 'Chrome on a computer — YouTube, Netflix and Prime Video' },
    ],
    sections: [
      {
        h: 'Why I made it',
        p: 'I wanted to train my ear with films. Similar tools were good, but I expected to hit a paywall sooner or later, so I built my own — first a bare-bones version for myself, then a public one anyone can use.',
      },
      {
        h: 'What it does',
        items: [
          'Blanks out part of each subtitle and pauses after every line. Type what you heard, then check the answer.',
          'Shows a Japanese translation, and you can click a hard word to see what it means.',
          'Works with subtitles on YouTube, Netflix and Prime Video.',
        ],
      },
      {
        h: 'Getting it published',
        p: 'I turned my personal version into one anyone could use, wrote a privacy policy, and submitted it to the Chrome Web Store for review. It went live in December 2026.',
      },
    ],
    links: [
      { label: 'Add to Chrome', url: 'https://chromewebstore.google.com/detail/dhkoeeomdpfeflphckminkpianknockl' },
      { label: 'Privacy policy', url: '/movie-dictation/privacy.html' },
    ],
  },
  {
    slug: 'speaking-examiner',
    title: 'AI Speaking Examiner',
    kind: 'Web app',
    year: '2026',
    lead: 'A mock speaking test for IELTS, Eiken and TOEFL. You sit the real format with an AI examiner, using nothing but your voice.',
    images: 'speaking-examiner',
    facts: [
      { k: 'Type', v: 'Web app (beta, nothing to install)' },
      { k: 'Released', v: 'December 2026' },
      { k: 'Runs on', v: 'A browser — Chrome or Edge recommended; works on iPhone too' },
      { k: 'Built with', v: 'The browser’s own speech recognition and voices; Gemini (with your own key) for follow-up questions and scoring. No server' },
    ],
    sections: [
      {
        h: 'The idea',
        p: 'Speaking is the hardest part of an English test to practise alone. This lets you go through the whole test exactly as it runs on the day: pick an exam, press start, and just talk.',
      },
      {
        h: 'What it does',
        items: [
          'Choose IELTS (Parts 1–3, about 11–14 minutes), the Eiken Grade 2 or Pre-1 interview, or TOEFL iBT in its 2026 format.',
          'Set questions follow the script; only the follow-ups that react to your answers are written by the AI. Preparation and speaking times are timed as in the real test.',
          'At the end, you are scored against each exam’s own criteria.',
          'In “Exam” mode the examiner stays neutral, as real ones do; “Practice” adds natural reactions. The examiner appears as a face or as a ring of light.',
        ],
      },
      {
        h: 'Decisions',
        items: [
          'There is no server, so I never receive your voice or your answers. Your key and your score history stay in your own browser.',
          'To keep it free, you bring your own Gemini key. A faster mode on OpenAI Realtime is paid and only works when you run the server on your own computer.',
          'Captions are off by default, because the real tests do not show them.',
          'JARVIS has a practice mode built on the same test scripts, and both run the test the same way.',
        ],
      },
    ],
    links: [{ label: 'Take a mock test', url: 'https://hatoiro.github.io/ai-speaking-examiner/' }],
  },
  {
    slug: 'jarvis',
    title: 'JARVIS',
    kind: 'Local AI',
    year: '2026',
    lead: 'My own voice assistant, running entirely on one MacBook Pro. Say “Hey Jarvis” and it answers out loud.',
    facts: [
      { k: 'Type', v: 'Voice assistant (personal; not released)' },
      { k: 'Runs on', v: 'A single MacBook Pro (M1, 16 GB)' },
      { k: 'Built with', v: 'No outside AI services — free and fully local. The language model is Gemma, running on MLX' },
    ],
    sections: [
      {
        h: 'The idea',
        p: 'A film-style sidekick that answers when called — built without spending money and without leaning on anyone else’s AI.',
      },
      {
        h: 'What it does',
        items: [
          'Answers out loud about the weather and my calendar, looks things up, and runs timers and music.',
          'I can talk to it from my iPhone or Apple Watch as well.',
        ],
      },
      {
        h: 'Decisions',
        items: [
          'No AI APIs: everything is free and local, and the whole brain lives on one MacBook Pro.',
          'To get better answers without a bigger model, I fine-tuned Gemma with LoRA and swapped it in in December 2026.',
          'JARVIS does not grade its own training replies. I read the candidates myself and decide which ones sound natural.',
        ],
      },
    ],
    links: [],
  },
];
