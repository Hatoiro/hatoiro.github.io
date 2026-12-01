// 取り込んだ note の記事一覧を公開しておく（次のビルドで note から取れなかったときの控え）
import notes from '../../data/notes.json';
export const GET = () => new Response(JSON.stringify(notes), { headers: { 'content-type': 'application/json' } });
