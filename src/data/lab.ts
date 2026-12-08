// ---------- 作品の詳しいページ（/lab/<slug>/） ----------
// Lab room のカードから「詳しく見る」で開くページ。英語版は lab.en.ts（同じ slug・同じ並び）。
// images = works/ の中のフォルダ名（ページの上に大きく出し、タップで全画面）
// facts = 一覧の小さな表、sections = 本文（p = 段落、items = 箇条書き）、links = 下のボタン
// 数字（ユーザー数など）が手に入ったら facts に足す
export type WorkPage = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  lead: string;
  images?: string;
  facts: { k: string; v: string }[];
  sections: { id?: string; h: string; p?: string; items?: string[] }[];
  links: { label: string; url: string }[];
};

export const workPages: WorkPage[] = [
  {
    slug: 'quiet-flight',
    title: 'QUIET FLIGHT',
    kind: 'Web app',
    year: '2026',
    lead: '時間を決めて、世界の空港へ「飛ぶ」集中タイマー。窓の外の景色と機内の音の中で、勉強や作業をする。',
    images: 'quiet-flight',
    facts: [
      { k: '種類', v: 'Web アプリ（ホーム画面に置ける）' },
      { k: '公開', v: '2026年11月' },
      { k: '使える場所', v: 'Mac・iPhone のブラウザ。一度開けば、ネットがなくても起動できる' },
      { k: 'つくり', v: 'HTML / CSS / JavaScript、GitHub Pages' },
    ],
    sections: [
      {
        h: 'ねらい',
        p: '集中アプリの多くは、時間を数えるだけ。机に向かうこと自体を少し楽しみにできないかと考え、集中する時間を「フライト」に置き換えた。見た目がすべてだと考えて、画面づくりにいちばん時間をかけた。',
      },
      {
        h: 'できること',
        items: [
          '出発案内板で行き先を選ぶと、航空会社のような搭乗券が出てから離陸する。',
          '定期便は羽田発の42路線。実際の飛行時間を1/5に縮め、国内線なら約25分、いちばん長い便でも2〜3時間の集中に収まる。',
          '集中時間から行ける空港を選ぶチャーター便、決まったルートを休憩をはさんで進む乗り継ぎ便、着いた空港から乗り継ぎ続ける「どこまで行けるか」も。地球を一周すると +10,000 マイル。',
          '離陸前に目標を書き、途中の機内食の時間に進み具合を確かめる。急に席を離れるときは「スリープ」で止められる。',
        ],
      },
      {
        h: 'こだわったこと',
        items: [
          '窓の景色、機体の揺れ、機内の音。集中を邪魔しない程度の臨場感にとどめた。',
          '画面の要素を重ねない。座席のアップグレードのような飾りは、にぎやかになりすぎるので入れなかった。',
          'ほかのタブで作業しながら使うので、PC でも iPhone でも開ける Web アプリに。Dock やホーム画面に置けば、アプリのように起動できる。',
        ],
      },
    ],
    links: [
      { label: '搭乗する', url: 'https://hatoiro.github.io/quiet-flight/' },
      { label: 'GitHub', url: 'https://github.com/Hatoiro/quiet-flight' },
    ],
  },
  {
    slug: 'lecture-tracker',
    title: 'Lecture Tracker',
    kind: 'Web app',
    year: '2026',
    lead: '講義の音声を聞きながら、先生がいま説明している資料の場所（スライドのページやレジュメの項目）を追いかけ、ページごとの書き起こしとノートを作るアプリ。',
    images: 'lecture-tracker',
    facts: [
      { k: '種類', v: 'Web アプリ（インストール不要）' },
      { k: '公開', v: '2026年12月' },
      { k: '使える場所', v: 'パソコンの Chrome / Edge' },
      { k: 'つくり', v: '文字起こしは Whisper（transformers.js・WebGPU）、資料の読み込みは pdf.js。先に作ったパソコン版は Python' },
    ],
    sections: [
      {
        h: 'ねらい',
        p: '授業中に話の流れを見失っても、いま資料のどこの話かがわかれば追いつける。聞こえにくい学生や、流れを見失いやすい学生の、授業中の補助を目的にしている。',
      },
      {
        h: 'できること',
        items: [
          '音声を文字にし、その内容から、先生がいま説明しているページを判定する。ページが変わるたびに、その間の書き起こしをページに結びつけて残す。',
          'スライドだけでなく、文字の多いレジュメ（見出しごとの項目で追う）、資料のない授業（話題が変わったところで区切る）、2コマ続きで複数の資料を使う授業にも対応する。',
          '授業の終わりに、ページごとの要点のまとめと、書き起こし全文のノート（.md）を保存できる。',
          '設定画面の「デモを見る」で、架空の講義を使って1分ほどで動きを確かめられる。',
        ],
      },
      {
        h: '決めたこと',
        items: [
          '音声はパソコンの外へ送らない。録音・文字起こし・ページの判定は、すべてブラウザの中で行う。',
          'AI の要約は標準でオフ。言い換えた要約より、先生の言葉そのものをページごとに残すことを優先した。',
          '判定や文字起こしには誤りがあるので、ノートテイクなど人による支援の代わりではなく、補助として位置づけている。',
        ],
      },
      {
        h: 'つくり方',
        p: 'プログラミングはほぼ初めてで、ターミナルに文字起こしとページ番号を出すだけの最小版から始めた。次にブラウザで見られる画面を作り、最後に、URL を開くだけで使えるブラウザ版に移した。ブラウザ版の判定は Python 版を移植したもので、同じ入力なら同じ結果になることを確かめている。',
      },
      {
        id: 'intl',
        h: '留学生向け（β）',
        p: '日本語で授業を受ける留学生向けに、書き起こしの下に翻訳（英語・中国語・韓国語・ベトナム語など）を添え、スライドの専門用語に対訳をつける。「効用」のような2文字の用語も拾う。授業のあとは2言語のノートを保存できる。翻訳はブラウザに入っている翻訳の機能を使い、パソコンの中で動く。',
      },
    ],
    links: [
      { label: '実際に使ってみる', url: 'https://hatoiro.github.io/lecture-tracker/' },
      { label: '留学生向け（β）', url: 'https://hatoiro.github.io/lecture-tracker/?for=intl' },
      { label: 'GitHub', url: 'https://github.com/Hatoiro/lecture-tracker' },
    ],
  },
  {
    slug: 'movie-dictation',
    title: 'Movie Dictation',
    kind: 'Chrome extension',
    year: '2026',
    lead: 'YouTube・Netflix・Prime Video の英語字幕を使って、穴埋めのディクテーションができる Chrome 拡張。',
    images: 'movie-dictation',
    facts: [
      { k: '種類', v: 'Chrome 拡張' },
      { k: '公開', v: '2026年12月（Chrome ウェブストア）' },
      { k: '使える場所', v: 'パソコンの Chrome で、YouTube・Netflix・Prime Video' },
    ],
    sections: [
      {
        h: 'きっかけ',
        p: '洋画で英語の聞き取りを練習したかった。似たツールもよかったが、いずれ有料の壁に当たると思い、自分で作ることにした。自分用の最小版から始めて、誰でも使えるように公開した。',
      },
      {
        h: 'できること',
        items: [
          '字幕の一部が空欄になり、1行ごとに動画が止まる。聞き取った言葉を入力して、答えを確かめる。',
          '和訳を表示でき、難しい単語はクリックすると意味がわかる。',
          'YouTube・Netflix・Prime Video の字幕に対応している。',
        ],
      },
      {
        h: '公開まで',
        p: '自分用に作ったものを、誰でも使える公開版に整え、プライバシーポリシーを用意して Chrome ウェブストアの審査に出した。2026年12月に公開。',
      },
    ],
    links: [
      { label: 'Chrome に追加する', url: 'https://chromewebstore.google.com/detail/dhkoeeomdpfeflphckminkpianknockl' },
      { label: 'プライバシーポリシー', url: '/movie-dictation/privacy.html' },
    ],
  },
  {
    slug: 'jarvis',
    title: 'JARVIS',
    kind: 'Local AI',
    year: '2026',
    lead: 'MacBook Pro 1台の中だけで動く、自分専用の音声アシスタント。「Hey Jarvis」と呼ぶと、声で答える。',
    facts: [
      { k: '種類', v: '音声アシスタント（自分用。公開はしていない）' },
      { k: '動く場所', v: 'MacBook Pro（M1・16GB）1台' },
      { k: 'つくり', v: '外の AI サービスを使わず、無料・ローカル。言葉のモデルは Gemma を MLX で動かす' },
    ],
    sections: [
      {
        h: 'ねらい',
        p: '呼べば答えてくれる映画のような相棒を、お金をかけず、外の AI に頼らずに作る。',
      },
      {
        h: 'できること',
        items: [
          '天気や予定、調べもの、タイマーや音楽の操作に、声で答える。',
          'iPhone や Apple Watch からも話しかけられる。',
        ],
      },
      {
        h: '決めたこと',
        items: [
          'AI の API は使わず、すべて無料・ローカル。頭脳は手元の MacBook Pro 1台に絞った。',
          'モデルの大きさは変えずに受け答えを良くするため、Gemma を LoRA で調整し、2026年12月に入れ替えた。',
          '調整に使う返答の良し悪しは JARVIS 自身には判定させず、候補を自分で読んで、自然かどうかを決めている。',
        ],
      },
    ],
    links: [],
  },
];
