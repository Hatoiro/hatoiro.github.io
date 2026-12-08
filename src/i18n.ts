// ------------------------------------------------------------
// 日本語・英語の切り替え。
// 日本語のページは今までどおり（/darkroom/ など）、英語のページは /en/ の下（/en/darkroom/ など）。
// サイトの中身の文章は src/data/site.ts（日本語）と src/data/site.en.ts（英語）、
// ボタンや案内などの短い文言はこのファイルの ui に書く。
// ------------------------------------------------------------
export type Lang = 'ja' | 'en';
export const LANGS: Lang[] = ['ja', 'en'];

export const langOf = (url: URL): Lang => (url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'ja');

// サイト内のリンクを、その言語のページに向ける（'/#lab' → '/en/#lab'、外のURLはそのまま）
export const localize = (lang: Lang, href: string) => {
  if (lang !== 'en' || !href.startsWith('/') || href.startsWith('//') || href.startsWith('/en/')) return href;
  return href === '/' ? '/en/' : href.startsWith('/#') ? `/en/${href.slice(1)}` : `/en${href}`;
};

// 今のページの、もう一方の言語のページ
export const pathIn = (lang: Lang, pathname: string) => {
  const base = pathname.replace(/^\/en(\/|$)/, '/');
  return lang === 'en' ? localize('en', base) : base;
};

export const ui = {
  ja: {
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    switchTo: 'English',
    switchShort: 'EN',
    switchAria: 'English version',
    navLabel: 'メイン',
    coverLabel: '表紙',
    issuesLabel: '号を選ぶ',
    yearsLabel: '年を選ぶ',
    latest: '最新回',
    latestFallback: '最新回は YouTube で',
    watchYouTube: 'YouTube で見る',
    allEpisodes: '全エピソード',
    earlier: 'これまでの回',
    follow: (h: string) => `@${h} をフォロー`,
    allDarkroom: 'Darkroom をぜんぶ見る',
    takeaways: (n: number) => `学び ${n}`,
    showMore: (n: number) => `もっと見る（あと ${n}）`,
    seeAll: (n: number) => `ぜんぶ見る（${n}）`,
    close: '閉じる',
    allArticles: 'すべての記事',
    readOnNote: 'note で読む',
    inJapanese: '',
    viewImages: (t: string, n: number) => `${t} の画像を見る（${n}枚）`,
    screenOf: (t: string) => `${t} の画面`,
    enlarge: (t: string) => `${t} を大きく見る`,
    openThing: (t: string) => `${t} をひらく`,
    open: 'ひらく',
    ytChannel: 'YouTube チャンネル',
    autoEpisodes: 'エピソードは YouTube から毎日自動で取り込まれます。',
    darkroomDesc: '石黒晴翔の写真。Canon EOS R と Nikon F3、オールドレンズで撮った東京・パリ・ナイロビ。',
    darkroomLede: 'Canon EOS R と Nikon F3、オールドレンズで撮ったもの。ロールを選んで、コマをタップすると大きく表示される。',
    heroAria: (t: string) => `${t} の1枚目を拡大`,
    tookAwaySub: '— 学び',
    deeper: '学びをもっと詳しく読む ↓',
    readMoreKicker: 'Read more — この旅から書いたこと',
    readTitle: '考えたことは、<em>note</em> に詳しく。',
    toReadingRoom: 'Reading room へ',
    otherTrips: 'ほかの旅',
    prevRoll: '← 前のロール',
    nextRoll: '次のロール →',
    journeyDesc: (t: string) => `${t} の写真。`,
    followNote: 'note でフォローする',
    autoNotes: '新しい記事は note から毎日自動で取り込まれます。',
    rollsLabel: 'ロール',
    toJourney: 'この旅のページへ →',
    frameAria: (l: string, n: number) => `${l} ${n} を拡大`,
    tapHint: 'コマをタップすると、大きく表示されます。',
    lbLabel: '拡大表示',
    prev: '前へ',
    next: '次へ',
    extraTag: '番外編',
    roomHandle: '晴翔の部屋 ↗',
    roomDesc: '石黒晴翔の部屋を、3Dで歩き回る。物をタップすると、その物にまつわる話が開く。',
    room: {
      sub: '晴翔の部屋', tod: '時間帯', morning: '朝', day: '昼', night: '夜', view2d: '2Dで見る', view3d: '3Dで見る', toHub: 'ハブへ',
      loading: '部屋を組み立てています…', reset: '全体を見る', back: '← 部屋に戻る', indexLabel: '部屋の物の一覧', pick: '一覧から選ぶ',
      hint2d: '光っている物をタップ', hint3d: 'ドラッグで回す · ホイール / ピンチで寄る · 物をタップ',
      fail3d: '3Dを読み込めなかったので、2Dで表示しています', no3d: 'この端末では3Dが使えないため、2Dで表示しています', reduced: '動きを減らす設定のため、2Dで表示しています',
      alt2d: '晴翔の部屋のイラスト。奥の角にギター、奥の壁に時計と机、右奥にターンテーブルとカメラ、左の壁にピアノと世界地図、右にベッドと窓、手前に本棚と入口。',
      aria3d: '晴翔の部屋（3D）。ドラッグで回転、ホイールかピンチで拡大、矢印キーでも回せます。',
    },
    notFoundSub: 'このコマは、まだ現像されていない。',
    backToCover: '表紙に戻る',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    switchTo: '日本語',
    switchShort: 'JA',
    switchAria: '日本語版',
    navLabel: 'Main',
    coverLabel: 'Cover',
    issuesLabel: 'Choose an issue',
    yearsLabel: 'Choose a year',
    latest: 'Latest episode',
    latestFallback: 'Watch the latest episode on YouTube',
    watchYouTube: 'Watch on YouTube',
    allEpisodes: 'All episodes',
    earlier: 'Earlier episodes',
    follow: (h: string) => `Follow @${h}`,
    allDarkroom: 'See the whole Darkroom',
    takeaways: (n: number) => `${n} takeaways`,
    showMore: (n: number) => `Show ${n} more`,
    seeAll: (n: number) => `See all ${n}`,
    close: 'Close',
    allArticles: 'All articles',
    readOnNote: 'Read on note',
    inJapanese: 'Written in Japanese.',
    viewImages: (t: string, n: number) => `View ${n} images of ${t}`,
    screenOf: (t: string) => `Screenshot of ${t}`,
    enlarge: (t: string) => `View ${t} larger`,
    openThing: (t: string) => `Open ${t}`,
    open: 'Open',
    ytChannel: 'YouTube channel',
    autoEpisodes: 'New episodes are pulled in from YouTube automatically every day.',
    darkroomDesc: 'Photographs by Haruto Ishiguro — Tokyo, Paris and Nairobi, shot on a Canon EOS R and a Nikon F3 with old lenses.',
    darkroomLede: 'Shot on a Canon EOS R and a Nikon F3, often through old lenses. Pick a roll and tap a frame to see it large.',
    heroAria: (t: string) => `Enlarge the first frame of ${t}`,
    tookAwaySub: '',
    deeper: 'Read more about what I learned ↓',
    readMoreKicker: 'Read more — what I wrote about this trip',
    readTitle: 'The full story is on <em>note</em>.',
    toReadingRoom: 'Go to the Reading room',
    otherTrips: 'Other journeys',
    prevRoll: '← Previous roll',
    nextRoll: 'Next roll →',
    journeyDesc: (t: string) => `Photographs from ${t}.`,
    followNote: 'Follow on note',
    autoNotes: 'New articles are pulled in from note automatically every day.',
    rollsLabel: 'Rolls',
    toJourney: 'Open this journey →',
    frameAria: (l: string, n: number) => `Enlarge ${l}, frame ${n}`,
    tapHint: 'Tap a frame to see it large.',
    lbLabel: 'Enlarged view',
    prev: 'Previous',
    next: 'Next',
    extraTag: 'Special',
    roomHandle: "Haruto's room ↗",
    roomDesc: "Walk around Haruto Ishiguro's room in 3D. Tap an object to open the story behind it.",
    room: {
      sub: "Haruto's room", tod: 'Time of day', morning: 'Morning', day: 'Day', night: 'Night', view2d: 'View in 2D', view3d: 'View in 3D', toHub: 'Back to the hub',
      loading: 'Putting the room together…', reset: 'See the whole room', back: '← Back to the room', indexLabel: 'Things in the room', pick: 'Pick from the list',
      hint2d: 'Tap anything that glows', hint3d: 'Drag to turn · scroll or pinch to zoom · tap an object',
      fail3d: "The 3D room couldn't load, so you're seeing it in 2D", no3d: "3D isn't available on this device, so you're seeing it in 2D", reduced: "Reduced motion is on, so you're seeing it in 2D",
      alt2d: "Illustration of Haruto's room: guitars in the far corner, a clock and desk on the back wall, a turntable and camera at the back right, a piano and world map on the left wall, a bed and window on the right, and a bookshelf and the door in front.",
      aria3d: "Haruto's room in 3D. Drag to turn, scroll or pinch to zoom; the arrow keys turn it too.",
    },
    notFoundSub: "This frame hasn't been developed yet.",
    backToCover: 'Back to the cover',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
