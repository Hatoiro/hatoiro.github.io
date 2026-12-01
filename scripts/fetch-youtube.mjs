// Pulls the latest noisystudyroom episodes from YouTube's public RSS feed
// and writes src/data/episodes.json. Runs in GitHub Actions before every build
// (and once a day on a schedule). If anything fails, the old file is kept.
import { readFile, writeFile } from 'node:fs/promises';

const HANDLE = 'noisystudyroom';
const CHANNEL_ID = 'UC_ihAbpMfL2QHORvJuUvITg'; // @noisystudyroom（チャンネルページを読まずに済むよう固定）
const LIVE = 'https://hatoiro.github.io/data/episodes.json'; // 公開中のサイトに置いてある前回分
const EXTRA = new URL('../src/data/episodes-extra.json', import.meta.url); // RSS から外れた古い回（手で足す）
const OUT = new URL('../src/data/episodes.json', import.meta.url);
const UA = { 'user-agent': 'Mozilla/5.0 (site build; +https://hatoiro.github.io)' , 'accept-language': 'ja,en;q=0.8' };

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

async function channelId() {
  if (process.env.YT_CHANNEL_ID) return process.env.YT_CHANNEL_ID;
  if (CHANNEL_ID) return CHANNEL_ID;
  const html = await (await fetch(`https://www.youtube.com/@${HANDLE}`, { headers: UA })).text();
  const m = html.match(/"externalId":"(UC[\w-]{22})"/) || html.match(/"channelId":"(UC[\w-]{22})"/) || html.match(/channel\/(UC[\w-]{22})/);
  if (!m) throw new Error('channel id not found');
  return m[1];
}

// 1本の動画のタイトル（oEmbed）と公開日（動画ページ）を取る
async function oneVideo(vid) {
  const url = `https://www.youtube.com/watch?v=${vid}`;
  let o = {};
  for (let i = 0; i < 3 && !o.title; i++) {
    const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`, { headers: UA });
    if (r.ok) o = await r.json(); else await new Promise((res) => setTimeout(res, 3000 * (i + 1)));
  }
  const html = await (await fetch(url, { headers: UA })).text().catch(() => '');
  const d = (html.match(/itemprop="datePublished" content="([^"]+)"/) || html.match(/"publishDate":"([^"]+)"/) || html.match(/"uploadDate":"([^"]+)"/) || [])[1] || '';
  return { id: vid, title: o.title, published: d, thumbnail: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`, url };
}

async function feed(id) {
  // 失敗しても数回やり直す（YouTube はたまにエラーを返す）
  for (let i = 0; i < 3; i++) {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { headers: UA });
    if (res.ok) return res.text();
    await new Promise((r) => setTimeout(r, 3000 * (i + 1)));
  }
  throw new Error('feed request failed');
}

async function main() {
  const id = await channelId();
  const xml = await feed(id);
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const pick = (re) => (e.match(re) || [])[1] || '';
    const vid = pick(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    return {
      id: vid,
      title: decode(pick(/<title>([^<]*)<\/title>/)),
      published: pick(/<published>([^<]+)<\/published>/),
      thumbnail: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
      url: pick(/<link rel="alternate" href="([^"]+)"/) || `https://www.youtube.com/watch?v=${vid}`,
    };
  }).filter((e) => e.id && !/\/shorts\//.test(e.url));
  if (!entries.length) throw new Error('feed had no entries');
  // YouTube の RSS は最新15本だけなので、公開中の前回分と合わせて古い回も残す
  const live = await fetch(LIVE, { headers: UA }).then((r) => (r.ok ? r.json() : [])).catch(() => []);
  const byId = new Map([...(Array.isArray(live) ? live : []), ...entries].map((e) => [e.id, e]));
  // 手で足した古い回：ID だけ、または { id, title, published } で書ける。足りない情報だけ YouTube から取る
  const extra = JSON.parse(await readFile(EXTRA, 'utf8').catch(() => '{}')).ids ?? [];
  for (const x of extra) {
    const want = typeof x === 'string' ? { id: x } : x;
    const have = byId.get(want.id) ?? {};
    let got = {};
    if (!(want.title || have.title) || !(want.published || have.published)) got = (await oneVideo(want.id).catch(() => null)) ?? {};
    const e = { ...have, ...Object.fromEntries(Object.entries(got).filter(([, v]) => v)), ...want };
    e.url ||= `https://www.youtube.com/watch?v=${want.id}`;
    e.thumbnail ||= `https://i.ytimg.com/vi/${want.id}/hqdefault.jpg`;
    if (e.title) byId.set(want.id, e);
    await new Promise((r) => setTimeout(r, 1500)); // 続けて取りに行くと断られるので間をあける
  }
  const no = (e) => Number((e.title.match(/#(\d+)/) || [])[1] || 0);
  const all = [...byId.values()].sort((x, y) => (x.published && y.published ? y.published.localeCompare(x.published) : no(y) - no(x)));
  await writeFile(OUT, JSON.stringify(all, null, 2) + '\n');
  console.log(`episodes: ${all.length} (feed ${entries.length}, channel ${id})`);
}

// 取れなかったときは、公開中のサイトにある前回分を使う（空のページにしないため）
async function fallback(err) {
  try {
    const live = await (await fetch(LIVE, { headers: UA })).json();
    if (Array.isArray(live) && live.length) {
      await writeFile(OUT, JSON.stringify(live, null, 2) + '\n');
      return console.warn(`episodes: used the live site's copy (${live.length}) — ${err.message}`);
    }
  } catch {}
  const old = await readFile(OUT, 'utf8').catch(() => '[]');
  console.warn(`episodes: kept existing file (${JSON.parse(old).length} entries) — ${err.message}`);
}

main().catch(fallback);
