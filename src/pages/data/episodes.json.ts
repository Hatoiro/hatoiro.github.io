// 取り込んだエピソード一覧を公開しておく（次のビルドで YouTube から取れなかったときの控え）
import episodes from '../../data/episodes.json';
export const GET = () => new Response(JSON.stringify(episodes), { headers: { 'content-type': 'application/json' } });
