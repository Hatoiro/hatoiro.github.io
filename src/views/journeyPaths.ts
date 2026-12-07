// 旅のページ（/darkroom/<フォルダ名>/）を、写真のフォルダごとに作る。日本語版・英語版で共通
import photos from '../data/photos.json';
type Roll = { id: string; label: string; frames: unknown[] };
export function journeyPaths() {
  const rolls = (photos.rolls as Roll[]).filter((r) => r.frames.length);
  return rolls.map((roll, i) => ({ params: { id: roll.id }, props: { roll, prev: rolls[i - 1] ?? null, next: rolls[i + 1] ?? null } }));
}
