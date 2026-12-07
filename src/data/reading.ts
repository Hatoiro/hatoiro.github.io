// Reading room — note の「レポート深掘りシリーズ」。記事一覧は scripts/fetch-note.mjs が notes.json に自動で取り込む
import notes from './notes.json';

export const reading = {
  series: 'レポート深掘りシリーズ',
  lede: '海外の金融機関が出すレポートを読んで、ひとつの問いを深掘る。note で書いているシリーズ。',
  note: 'https://note.com/hatoiro',
};
// 英語版（/en/）の文言。記事そのものは日本語
export const readingEn = {
  series: 'Report Deep Dive',
  lede: 'I read reports from global financial institutions and dig into one question each time. A series I write on note — in Japanese.',
  note: 'https://note.com/hatoiro',
};
export const readingFor = (lang: 'ja' | 'en') => (lang === 'en' ? readingEn : reading);

type Raw = { title: string; url: string; published: string; thumbnail: string };
export type Article = Raw & { no?: string; source?: string; topic?: string; extra?: boolean };

// タイトルから番号・出典・テーマを読む
//  本編：【レポート深掘りシリーズ #3】Morgan Stanleyのレポートから深掘る「関税戦争の行方」
//        → 出典は「〜から深掘る」の前（末尾の「のレポート」は省く）、テーマは「」の中
//  番外編：【#6・番外編】ケニアで揺さぶられた「文化」と「権利」の物差し → 「番外編」、テーマは】の後ろ全部
//  どちらでもない記事は、タイトルをそのまま出す
const MAIN = /【\s*レポート深掘りシリーズ\s*#(\d+)\s*】\s*(.+?)から深掘る\s*「(.+)」/;
const EXTRA = /【[^】]*?#(\d+)[^】]*?番外編[^】]*】\s*(.+)$/;
const ANY_NO = /【[^】]*?#(\d+)[^】]*】\s*(.+)$/;
export const articles: Article[] = (notes as Raw[]).map((n): Article => {
  let m = n.title.match(MAIN);
  if (m) return { ...n, no: m[1], source: m[2].replace(/のレポート$/, '').trim(), topic: m[3].trim() };
  if ((m = n.title.match(EXTRA))) return { ...n, no: m[1], source: '番外編', topic: m[2].trim(), extra: true };
  if ((m = n.title.match(ANY_NO))) return { ...n, no: m[1], topic: m[2].trim() };
  return n;
}).sort((a, b) => (b.published || '').localeCompare(a.published || '') || Number(b.no ?? 0) - Number(a.no ?? 0));
export const articlesByUrl = (urls: string[] = []) => urls.map((u) => articles.find((a) => a.url === u)).filter((a): a is Article => !!a);
// 英語版で出す記事のテーマと出典（URLごと）。ここにない記事は日本語のタイトルのまま
export const notesEn: Record<string, { topic: string; source?: string }> = {
  'https://note.com/hatoiro/n/n5b9a4b9d8b44': { topic: 'Can the “Oracle of Omaha”’s magic be explained by numbers?', source: 'Buffett’s shareholder letters' },
  'https://note.com/hatoiro/n/ne36aa3697c2e': { topic: 'The yardsticks of “culture” and “rights” — what Kenya shook in me' },
  'https://note.com/hatoiro/n/n48abda623184': { topic: 'Why does Kenya pay people, not cash registers?', source: 'Safaricom’s results' },
  'https://note.com/hatoiro/n/n9d37e53b9987': { topic: 'Why can’t the EU take its own medicine?', source: 'The Draghi report' },
  'https://note.com/hatoiro/n/n93138adfac66': { topic: 'Where is the tariff war heading?', source: 'Morgan Stanley' },
  'https://note.com/hatoiro/n/n33c0715e82ab': { topic: 'Is de-dollarization really happening?', source: 'J.P. Morgan' },
  'https://note.com/hatoiro/n/nd7e6755ba9e0': { topic: 'What is gold really worth?', source: 'Goldman Sachs’s gold forecast' },
};
export const inLang = (a: Article, lang: 'ja' | 'en'): Article => (lang === 'en' && notesEn[a.url] ? { ...a, ...notesEn[a.url] } : a);
export const fmtDate = (d: string) => d.replaceAll('-', '.');
