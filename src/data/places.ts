// Map room の地図に立てるピン。写真のロール（photos/ のフォルダ名）→ [緯度, 経度]
// 市や国の中心くらいの粗さにする（家や宿の近くを指さない）。ここにないロールはピンなし（High School など）
// side = ラベルを点の左右どちらに出すか、dy = ラベルを上下にずらす量（px。近い場所どうしで重ならないように）
// home = 旅の起点（ここから各地へ線を引く）
export const places: Record<string, { at: [number, number]; side?: 'l' | 'r'; dy?: number; home?: boolean }> = {
  kanto: { at: [35.68, 139.76], side: 'r', home: true },
  '2025_kyoto': { at: [35.01, 135.77], side: 'l', dy: 4 },
  '2025_kushiro': { at: [42.98, 144.38], side: 'l' },
  '2025_taipei': { at: [25.03, 121.57], side: 'r' },
  '2025_italy': { at: [41.9, 12.5], side: 'r' },
  '2026_london': { at: [51.51, -0.13], side: 'l', dy: -9 },
  '2026_paris': { at: [48.86, 2.35], side: 'l', dy: 9 },
  '2026_heidelberg': { at: [49.4, 8.69], side: 'r' },
  '2026_kenya': { at: [-1.29, 36.82], side: 'r' },
};

// public/map/world.svg（経度 -12〜150・緯度 -7〜62 を切り出した地図）の中での位置（%）
// scripts で地図を作り直したときは、この係数も合わせて変える
const M = { x0: 0.074074, xk: 0.0061728, y0: 0.898469, yk: -0.0144914 };
export const mapPos = ([lat, lon]: [number, number]) => ({ x: (M.x0 + M.xk * lon) * 100, y: (M.y0 + M.yk * lat) * 100 });
