// ------------------------------------------------------------
// サイトの文言はほぼすべてここで管理する（部屋の中の説明だけは room.ts）。
// 空欄（'' や null）の項目はページに出ない仕組みなので、
// 決まったものから埋めていけばいい。
// ------------------------------------------------------------

// 公開準備中は true。検索エンジンに載らないようにする（完成したら false に）
export const draft = false;

// LINE などでリンクを共有したときに出る説明文（トップページ）。各ページの説明は、それぞれのページで指定
export const shareDescription = '石黒晴翔（いしぐろ はると）のポートフォリオサイトです。Portfolio of Haruto Ishiguro.';

export const profile = {
  nameJa: '石黒晴翔',
  nameEn: 'Haruto Ishiguro',
  nameKana: 'いしぐろ はると',
  headline: 'VC | Analyst | UTokyo student',
  location: 'Tokyo, Japan',
  intro: '東京大学で経済を学びながら、スタートアップ投資の現場に立ち、ポッドキャストで話し、写真を撮り、アプリをつくっている。このサイトは、その記録のアーカイブ。',
};

// SNS — URL が空のものは表示されない
export const socials = [
  { name: 'YouTube', handle: '@noisystudyroom', url: 'https://www.youtube.com/@noisystudyroom' },
  { name: 'Spotify', handle: 'noisystudyroom', url: 'https://open.spotify.com/show/033XrQOUG2qLNHDLtBC7ce' },
  { name: 'Apple Podcast', handle: 'noisystudyroom', url: 'https://podcasts.apple.com/jp/podcast/%E9%A8%92%E3%81%8C%E3%81%97%E3%81%84%E8%87%AA%E7%BF%92%E5%AE%A4/id6795637556' },
  { name: 'note', handle: 'hatoiro', url: 'https://note.com/hatoiro' },
  { name: 'Instagram', handle: 'hato_iro', url: 'https://www.instagram.com/hato_iro/' },
  { name: 'Facebook', handle: '石黒晴翔', url: 'https://www.facebook.com/profile.php?id=100076340807338&locale=ja_JP' },
  { name: 'LinkedIn', handle: 'Haruto Ishiguro', url: 'https://www.linkedin.com/in/haruto-ishiguro-96268a271/' },
  { name: 'GitHub', handle: 'Hatoiro', url: 'https://github.com/Hatoiro' },
  { name: 'Mail', handle: '', url: '' },
].filter((s) => s.url);

export const podcast = {
  name: 'noisystudyroom',
  tagline: '',
  about: '身の回りの面白い友人を連れてきてインタビューする、30分ほどの質素なpodcast。YouTube・Spotify・Apple Podcasts で配信している。',
  youtube: 'https://www.youtube.com/@noisystudyroom',
  spotify: 'https://open.spotify.com/show/033XrQOUG2qLNHDLtBC7ce',
  apple: 'https://podcasts.apple.com/jp/podcast/%E9%A8%92%E3%81%8C%E3%81%97%E3%81%84%E8%87%AA%E7%BF%92%E5%AE%A4/id6795637556',
};

export const instagram = { handle: 'hato_iro', url: 'https://www.instagram.com/hato_iro/' };

// ---------- 年譜：各年は雑誌の「号」 ----------
export type Entry = { m: string; tag: 'Education' | 'Work' | 'Journey' | 'Podcast' | 'Photo' | 'Lab' | 'Writing' | 'Media'; title: string; body?: string; roll?: string; href?: string; short?: string };   // short = トップの案内板に出す短い題、roll = 旅のページ（photos/ のフォルダ名）へリンク、href = 外のページへリンク
export type Issue = { id: string; tab: string; big: string; kicker: string; theme: string; tone: string; lines: { k: string; v: string }[]; entries: Entry[] };

export const issues: Issue[] = [
  {
    id: 'pre', tab: '〜2024', big: '’24', kicker: 'Back issues · 〜2024', theme: 'ここまでのこと。', tone: '#3E3A34',
    lines: [
      { k: 'Kaisei', v: 'Entered Kaisei High School' },
      { k: 'Summer school', v: 'Studied economics at Choate Rosemary Hall' },
    ],
    entries: [
      { m: '2022.04', tag: 'Education', title: '開成高校 入学' },
      { m: '2022 夏', tag: 'Education', title: 'Choate Rosemary Hall', body: 'アメリカのサマースクールで経済を学ぶ。' },
    ],
  },
  {
    id: '2025', tab: '2025', big: '2025', kicker: 'Issue 2025', theme: '東京大学へ。投資の現場へ。', tone: '#2E3136',
    lines: [
      { k: 'Graduation', v: 'Graduated from Kaisei High School' },
      { k: 'University', v: 'Entered the University of Tokyo' },
      { k: 'Venture capital', v: 'Started as an intern at HIRAC FUND' },
    ],
    entries: [
      { m: '03', tag: 'Education', title: '開成高校 卒業' },
      { m: '04', tag: 'Education', title: '東京大学 入学', body: '経済を学びはじめる。' },
      { m: '04', tag: 'Work', title: 'HIRAC FUND でインターン開始', body: 'Money Forward Venture Partners のアシスタントとして、スタートアップ投資の現場へ。' },
      { m: '06–07', tag: 'Writing', title: 'note「レポート深掘りシリーズ」開始', href: '/reading-room/', body: '海外の金融機関のレポートを読んで深掘る。#1 Goldman Sachs（金の価値）、#2 J.P.Morgan（ドル離れ）、#3 Morgan Stanley（関税戦争）。' },
    ],
  },
  {
    id: '2026', tab: '2026 NOW', big: '2026', kicker: 'Issue 2026 · Now', theme: '外に出て、つくりはじめた年。', tone: '#26221E',
    lines: [
      { k: 'Podcast', v: 'noisystudyroom — unhurried talks with friends on work, life, and the space between' },
      { k: 'Photographs', v: 'Tokyo, Paris, Kenya — seen through old glass' },
      { k: 'Journeys', v: 'From EU policy at Sciences Po to mobile money in Kenya' },
      { k: 'Works', v: 'QUIET FLIGHT, Lecture Tracker & Movie Dictation — tools I wished existed, so I built them' },
    ],
    entries: [
      { m: '02–03', tag: 'Journey', title: 'Sciences Po, Paris', roll: '2026_paris', body: 'Spring school で EU affairs を。EU経済と物流を学ぶ。' },
      { m: '04', tag: 'Education', title: '東京大学 2年に' },
      { m: '09', tag: 'Journey', title: 'Kenya Study Tour', roll: '2026_kenya', body: '現地の経済と、電子決済を見に行く。' },
      { m: '11', tag: 'Work', title: 'QUIET FLIGHT 公開', href: 'https://hatoiro.github.io/quiet-flight/', body: '世界の空港を巡る、集中のためのフライトアプリ。' },
      { m: '11–', tag: 'Writing', title: 'note「レポート深掘りシリーズ」再開', href: '/reading-room/', body: '1年4か月ぶりに再開。#4 ドラギ・レポート（EU）、#5 Safaricom の決算（ケニアの電子決済）、#6 番外編「文化」と「権利」の物差し、#7 バフェットの株主への手紙。' },
      { m: '12', tag: 'Work', title: 'Lecture Tracker 公開（翻訳版β）', href: 'https://hatoiro.github.io/lecture-tracker/', body: '講義の音声を聞いて、先生がいま話しているスライドを追いかけるアプリ。文字起こしはブラウザの中で動き、誰でもそのまま使える。留学生向けに、英訳と対訳の用語集を添える翻訳版（β）も試験公開。' },
      { m: '12', tag: 'Work', title: 'Movie Dictation 公開', href: 'https://chromewebstore.google.com/detail/dhkoeeomdpfeflphckminkpianknockl', body: '動画の英語字幕で穴埋めディクテーションができる Chrome 拡張を、Chrome ウェブストアで公開。' },
      { m: '12', tag: 'Work', title: 'AI Speaking Examiner 公開（β）', href: 'https://hatoiro.github.io/ai-speaking-examiner/', body: 'IELTS・英検・TOEFL のスピーキングを、本番と同じ形式で AI の採点官と練習できる模擬試験。' },
      { m: '12', tag: 'Media', title: 'テレビ朝日「ワイド！スクランブル」に出演', short: 'TV出演 ワイド！スクランブル', body: '「今年の世相を4文字で表現」の街頭インタビューで、今年を「毎日全力」と表し、経済の観点から見に行ったケニアのことも話した。', href: '/front-room/#media' },
    ],
  },
];
export const currentIssue = '2026';

// ---------- アクセス解析 ----------
// GoatCounter（Cookie を使わない、軽い無料の解析）のコード。https://www.goatcounter.com/ で作った「〇〇.goatcounter.com」の〇〇を入れる。
// 空のあいだは何も読み込まない
export const goatcounter = 'hatoiro';

// ---------- 作品 ----------
// kind = 種類（Web app / Video / Print など）、year = 制作年
// youtube = YouTube の動画URL（入れるとサムネイル付きで表示。空なら非表示）
// images = works/ の中のフォルダ名（パンフレットのページなど。タップで全画面）
// url = 作品のサイト（画像をタップするとそこへ飛ぶ）。url がなく images があれば、タップで全画面
// page = 詳しいページ（src/data/lab.ts の slug）。あるとカードに「詳しく見る」が付く
export type Work = { title: string; kind: string; year: string; body: string; url?: string; cta?: string; youtube?: string; images?: string; color?: string; page?: string };
export const featuredWork: Work = {
  title: 'QUIET FLIGHT', kind: 'Web app', year: '2026', page: 'quiet-flight',
  body: '時間をセットして、世界の空港へ飛ぶ集中タイマー。出発案内板で行き先を選び、搭乗券を受け取って離陸する。',
  url: 'https://hatoiro.github.io/quiet-flight/',
  cta: '搭乗する',
  images: 'quiet-flight',
};
export const works: Work[] = [
  { title: 'Lecture Tracker', kind: 'Web app', year: '2026', body: '講義の音声を聞きながら、先生がいま説明しているスライドを追いかけるアプリ。文字起こしはブラウザの中で動き、音声は外に送らない。', url: 'https://hatoiro.github.io/lecture-tracker/', cta: '実際に使ってみる', images: 'lecture-tracker', page: 'lecture-tracker' },
  { title: 'Lecture Tracker for International Students (β)', kind: 'Web app', year: '2026', body: 'For international students taking lectures in Japanese. Adds a translation (English, Chinese, Korean, Vietnamese and more) under the live transcript and to the technical terms on the slides, and saves bilingual notes after class. Translation runs on your own computer.', url: 'https://hatoiro.github.io/lecture-tracker/?for=intl', cta: 'Try it', images: 'lecture-tracker-intl', page: 'lecture-tracker#intl' },
  { title: 'Movie Dictation', kind: 'Chrome extension', year: '2026', body: 'YouTube・Netflix・Prime Video の英語字幕で、穴埋めディクテーション。1行ごとに止まって聞き取りを入力し、和訳や難しい単語の意味も確かめられる。', url: 'https://chromewebstore.google.com/detail/dhkoeeomdpfeflphckminkpianknockl', cta: 'Chrome に追加する', images: 'movie-dictation', color: '#1C2433', page: 'movie-dictation' },
  { title: 'AI Speaking Examiner', kind: 'Web app', year: '2026', body: 'IELTS・英検（2級・準1級）・TOEFL のスピーキングを、本番と同じ形式で、AI の採点官と声だけで練習できる模擬試験。終わると試験の基準に沿って採点する。', url: 'https://hatoiro.github.io/ai-speaking-examiner/', cta: '模試を受ける', images: 'speaking-examiner', page: 'speaking-examiner' },
  { title: 'JARVIS', kind: 'Local AI', year: '2026', body: 'MacBook Pro 1台の中だけで動く、自分専用の音声アシスタント。「Hey Jarvis」と呼ぶと、天気や予定、調べもの、タイマーや音楽の操作に声で答える。iPhone や Apple Watch からも話しかけられる。無料・ローカルで、外のAIには頼らない。', images: 'jarvis', color: '#0D0D0C', page: 'jarvis' },
  { title: '三田春日神社 例大祭2026', kind: 'Video', year: '2026', body: '3年に1度の、三田春日神社の例大祭の映像。大雨の中、記録と映像美の追求を試みた。', youtube: 'https://youtu.be/F0lGEvlRDMo' },
  { title: 'HIRAC FUND ウェブサイト リニューアル', kind: 'Website', year: '2026.04 — 06', body: 'コーポレートサイトのリニューアルPJを主導。デザイン、バックオフィス、社内の要望をつなぎながら、複数の部署を横断して指揮をとった。', url: 'https://www.hirac.co.jp/', cta: 'サイトを見る', images: 'hirac-hp', color: '#14213D' },
  { title: 'HIRAC FUND メンバーインタビュー', kind: 'Writing', year: '2026.08 —', body: 'HIRAC FUND のメンバーにインタビューし、紹介記事を執筆している。', images: 'hirac-blog', color: '#2B2B29' },
  { title: '三田春日神社 例大祭2023', kind: 'Video', year: '2023', body: '3年に1度の、三田春日神社の例大祭の映像。灼熱の中初めて長時間動画を撮り編集する経験。', youtube: 'https://www.youtube.com/watch?v=mlkUUPkw58c' },
  { title: '運動会 青組パンフレット', kind: 'Print', year: '2024', body: '開成の運動会で、自分の組・青組のパンフレットをつくった。', images: 'aogumi-pamphlet', color: '#1F3E8C' },
];
// images = works/<名前>/ の画像を小さなサムネイルとして表示（タップで全画面）
export const lab: { title: string; note: string; status: string; images?: string }[] = [
  { title: '三田春日神社 3D', note: '境内を歩いて参拝できるサイト', status: 'In progress', images: 'kasuga-3d' },
  { title: 'Robi × AI', note: '組み立てたロボットに知能を', status: 'Concept' },
];

// ---------- 写真（暗室） ----------
// 写真は photos/ フォルダに入れるだけ（photos/README.md 参照）。ここに書く必要はない。

// ---------- 旅のページ（/darkroom/<フォルダ名>/） ----------
// photos/ のフォルダごとに自動でページができる。ここに書いた旅には、説明と「学び」が付く。
// 学びは Notion の「キャリアの材料庫」（経験データベース）から抜き出したもの。
// 旅のページの文言。learnings は見出し（t）ごとのまとまり。reads = この旅について書いた note の記事URL（Reading room からも同じ記事が出る）
export type Journey = { title?: string; place?: string; period?: string; context?: string; learnings?: { t?: string; items: string[] }[]; reads?: string[] };
export const journeys: Record<string, Journey> = {
  '2026_kenya': {
    title: 'Kenya',
    place: 'Nairobi · Kisumu · Nandi · Amboseli · Mombasa',
    period: '2026.09.11 — 09.19',
    context: '経済と電子決済をテーマにしたスタディツアー。都市と地方、いくつもの地域をまわり、マサイの村の小学校や茶工場、コーヒー農園も訪ねた。',
    learnings: [
      {
        t: '「レジ」ではなく「人」に払う国',
        items: [
          'M-Pesa は店の決済手段ではなく、出稼ぎの仕送りの手段として生まれた「個人の口座」だった。日本の PayPay が加盟店を増やすところから広がったのに対し、M-Pesa は全員が口座を持つことを前提に、店を後から載せている。',
          '個人に送ると送り手が手数料を払い、店の番号に払えば客は無料になる。手数料の設計にも、「個人の口座」として生まれた出自が表れている。',
          'マサイの村で、工芸品の代金を村長に M-Pesa で送った。加盟店の手続きなしに誰でも受け取り手になれる設計こそが、銀行の支店がない地域まで電子決済を届けた。',
          'それでも、成人の約1割は正規の金融を使えていない。ケニアは「日本の先を行く国」ではなく、「別の道を通って遠くまで来た国」だと考えるようになった。',
        ],
      },
      {
        t: '経済を見る目',
        items: [
          '日本で当たり前の経済・金融インフラは、ほかの国では当たり前ではない。',
          '電子決済の広がりは、技術だけでなく、暮らし・金融へのアクセス・商習慣・経済の仕組みと一緒に見ないと分からない。',
          '経済を知るには、統計や文献だけでなく、現地の人の行動や制度、暮らしを自分の目で見ることが大事。',
        ],
      },
      {
        t: '「文化」と「権利」の物差し',
        items: [
          '「文化だから」「伝統だから」で議論が止まる場面に出会った。文化の尊重と普遍的な倫理の境目はどこにあるのか、まだ答えは出ていない。',
          '現地では、同じ慣習への反対が経済や健康の言葉で語られていた。自分は「権利」の物差しでしか物事を見ていなかったと気づいた。',
          '価値観を一方的に押しつければ植民地主義の繰り返しになる。でも違和感を「仕方ない」で済ませるのも違う。その違和感を仲間と話し合った長い夜が、旅のハイライトだった。',
          'ケニアで受けた衝撃は、きっと外から見た日本にもある——そう相対化できるようになった。',
          'ほとんどの訪問先で歌と踊りで迎えられ、別れ際にはハグで送り出された。価値観が違っても、よそから来た人を迎えることはできる。',
        ],
      },
    ],
    reads: ['https://note.com/hatoiro/n/n48abda623184', 'https://note.com/hatoiro/n/ne36aa3697c2e'],
  },
  '2026_paris': {
    title: 'Paris',
    place: 'Sciences Po, Paris',
    period: '2026.02 — 03',
    context: 'Sciences Po の Spring school で、EU の経済と政治を5つの授業で学んだ。欧州議会を見学し、スイスやブリュッセル、ロンドンにも足を運んだ。',
    learnings: [
      {
        t: 'EU はなぜ処方箋を飲めないのか',
        items: [
          'ユーロは「市場は効率的で、政府の景気対策はいらない」という1990年代の考えで設計された。金融政策はインフレ抑制だけ、財政には赤字の上限、産業政策は実質的に競争政策——古い理論に基づく古い処方から抜け出せずにいる。',
          '共通の財政能力は必要だが、政治的に現実的ではない。次善策として、投資だけを財政ルールの上限から外す「ゴールデン・ルール」がある。',
          '市場と通貨は EU が担う一方で、税・防衛・外交は加盟国が握っている。この「超国家」と「政府間」の緊張が、決定を遅くしている。',
          '危機は統合を進める。コロナ禍で、EU は初めて大規模な共同債に踏み切った。',
        ],
      },
      {
        t: '現地で見たヨーロッパ',
        items: [
          '欧州議会の同時通訳ブースを見て、言語・財布・決め方の違いを残したまま一つになるコストが、米国との差の根にあると感じた。そのコストは、民主的な正統性の裏返しでもある。',
          '「ヨーロッパ」の境界は EU の境界と一致しない。スイスは EU の外でもシェンゲン圏で、ユーロスターではブレグジット後も「EU レーン」が残っていた。それでもヒトとモノの移動では、単一市場が機能している。',
        ],
      },
      {
        t: '日本への視点',
        items: [
          '国ごとではなく、複数の国が制度や市場を共有する「経済圏」として経済を見る視点を得た。',
          '日本と EU は高齢化と低成長で似ていると言われるが、原因は違う。EU は制度が投資を縛り、日本は制度上は自由なのに投資が伸びていない。停滞を制度だけで説明することはできない。',
          '国際的な学びの場に身を置いて、自分の知識や考え方を相対化できた。',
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
  darkroomLede: 'Canon EOS R と Nikon F3、オールドレンズで撮ったもの。良いコマには赤丸を。',
  darkroomEmpty: '現像中。写真は、東京・パリ・ナイロビのロールから順にここへ並びます。',
  instaTitle: '毎日のコマは、\nInstagram で。',
  instaSoon: 'アカウントは近日公開。',
  mapKicker: 'Journeys — 旅',
  mapLede: '行った場所ごとに、写真と、そこで考えたことを。',
  chronicleKicker: 'Chronicle — 年譜',
  worksKicker: 'Works — つくったもの',
  labHead: 'On the bench — 制作中・実験中のもの',
  roomKicker: 'My room — 晴翔の部屋',
  roomTitle: 'My ',
  roomTitleItalic: 'room',
  roomSub: '晴翔の部屋に入って、物をタップすると、その物にまつわる話が開く。',
  roomCta: '部屋へ →',
};

// ---------- プロフィール（LinkedIn と同じ範囲） ----------
// ---------- Front room のいちばん上（初めて会う人が30秒でつかむ部分） ----------
// 書くのは、サイトのほかの場所でも確かめられる事実だけ。志望業界は書かない
export const brief = {
  now: 'HIRAC FUND（VC）インターン ／ 東京大学 2年・経済',
  summary: '現場を自分の目で見て、仕組みから考え、形にして公開するところまでやる。投資の現場、海外、ものづくりの3つで、それを続けています。',
  highlights: [
    { k: '人を動かす', period: '2026.04 — 06', t: 'HIRAC FUND コーポレートサイトの刷新を主導', b: 'インターンとしてプロジェクトを主導。デザイン、バックオフィス、社内の要望をつなぎ、複数の部署を横断して進めた。', links: [{ l: '公開されたサイト', u: 'https://www.hirac.co.jp/' }] },
    { k: '現地で考える', period: '2026.02 / 09', t: 'パリで EU 経済を学び、ケニアで電子決済を見た', b: 'ケニアでは M-Pesa を使い、「店の決済手段ではなく、個人の口座として広がった」と読み解いた。考えたことは note で公開。', links: [{ l: 'ケニアの学び', u: '/darkroom/2026_kenya/' }, { l: 'パリの学び', u: '/darkroom/2026_paris/' }, { l: 'note の記事', u: '/reading-room/' }] },
    { k: '作って届ける', period: '2026.11 — 12', t: '自分が欲しかった学習ツールを、4つ作って公開', b: 'プログラミングはほぼ初めてから。講義を追うアプリ、洋画のディクテーション、スピーキング模試、集中タイマーを、誰でも使える形にした。', links: [{ l: 'Lecture Tracker', u: '/lab/lecture-tracker/' }, { l: 'Movie Dictation', u: '/lab/movie-dictation/' }, { l: 'AI Speaking Examiner', u: '/lab/speaking-examiner/' }, { l: 'QUIET FLIGHT', u: '/lab/quiet-flight/' }] },
  ],
};
export const experience = [
  { role: 'Assistant（Internship）', org: 'HIRAC FUND | Money Forward Venture Partners, Inc.', period: '2025.04 — 現在', place: 'Tokyo, Japan · On-site' },
];
export const education = [
  { school: '東京大学 The University of Tokyo', detail: 'Economics · 2年', period: '2025.04 — 2029.03（予定）' },
  { school: 'Sciences Po', detail: 'Spring school, EU affairs', period: '2026.02 — 2026.03' },
  { school: '開成高校 Kaisei High School', detail: '', period: '2022.04 — 2025.03' },
  { school: 'Choate Rosemary Hall', detail: 'Summer school, Economics', period: '2022.06 — 2022.08' },
];
// ---------- メディア（Front room の Media 欄。新しいものを上に） ----------
// 番組の映像や画面写真は載せない（放送局のものなので）。文字で紹介し、公式の公開ページがあれば url に
export const media: { date: string; outlet: string; title: string; body: string; url?: string; details?: { k: string; v: string }[] }[] = [
  {
    date: '2026.12',
    outlet: 'テレビ朝日「ワイド！スクランブル」ピックアップNEWS',
    title: '今年を四字で表すと「毎日全力」',
    body: '「今年の世相を4文字で表現」という特集（最優秀賞は「船渡多難」）の街頭インタビューに、東京大学教養学部2年生として答えました。',
    details: [
      { k: '質問', v: '今年1年を四文字で表すと？' },
      { k: '答え', v: '「毎日全力」（フリップに手書きで）' },
      { k: '話したこと', v: '「不安は解消されないかなと思って、1年間は毎日全力で生きて」' },
      { k: 'ケニア', v: '「経済的な観点からケニアという国を見てみたいと思って行った」。現地で撮った写真も、本人提供として紹介されました。' },
      { k: '撮影', v: '東京・文京区' },
    ],
  },
];

export const interests = [
  { t: 'Podcast', s: 'noisystudyroom を友人と' },
  { t: 'Photography', s: 'Canon EOS R、Nikon F3、オールドレンズ' },
  { t: 'Tennis', s: 'テニスサークル ALLDC' },
  { t: 'Making', s: 'Webアプリ、3D、AIのツール' },
  { t: 'Music', s: 'ギター、レコード（Harry Styles、SZA）' },
];
