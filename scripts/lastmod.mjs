// サイトマップの更新日。ビルドした日ではなく、そのページの中身が実際に変わった日を返す
//（毎回ビルド日を入れると、検索エンジンに信用されなくなるため）。分からないときは undefined で、更新日を付けない
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const git = (...args) => { try { return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
// 履歴が最新の1件しかないと、どのファイルも「今日変わった」ことになるので使わない
const hasHistory = git('rev-parse', '--is-shallow-repository') === 'false';
const cache = new Map();
const changed = (...files) => {
  if (!hasHistory) return undefined;
  const key = files.join('|');
  if (!cache.has(key)) cache.set(key, git('log', '-1', '--format=%cI', '--', ...files) || undefined);
  return cache.get(key);
};
const newest = (file) => {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')).map((x) => x.published).filter(Boolean).sort((a, b) => new Date(b) - new Date(a))[0]; } catch { return undefined; }
};

export function lastmod(url) {
  const path = decodeURIComponent(new URL(url).pathname);
  const en = path.startsWith('/en/');
  const p = en ? path.slice(3) : path;
  const site = en ? 'src/data/site.en.ts' : 'src/data/site.ts';
  const eps = () => newest('src/data/episodes.json'), notes = () => newest('src/data/notes.json');
  let dates = [];
  if (p === '/') dates = [changed('src/views/Home.astro', site), eps(), notes()];
  else if (p === '/studyroom/') dates = [changed('src/views/Studyroom.astro'), eps()];
  else if (p === '/reading-room/') dates = [changed('src/views/ReadingRoom.astro', 'src/data/reading.ts'), notes()];
  else if (p === '/front-room/') dates = [changed('src/views/FrontRoom.astro', site)];
  else if (p === '/darkroom/') dates = [changed('src/views/DarkroomPage.astro', 'photos')];
  else if (p.startsWith('/darkroom/')) dates = [changed('src/views/Journey.astro', `photos/${p.split('/')[2]}`)];
  else if (p.startsWith('/lab/')) dates = [changed('src/views/WorkPage.astro', en ? 'src/data/lab.en.ts' : 'src/data/lab.ts')];
  else if (p === '/room/') dates = [changed('src/views/Room.astro', en ? 'src/data/room.en.ts' : 'src/data/room.ts')];
  const ms = dates.filter(Boolean).map((d) => new Date(d).getTime()).filter((n) => !Number.isNaN(n));
  return ms.length ? new Date(Math.max(...ms)).toISOString() : undefined;
}
