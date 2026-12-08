// Map room の地図（public/map/world.svg）を作り直すスクリプト。ふだんのビルドでは使わない。
// 使い方: npm i --no-save world-atlas@2 topojson-client d3-geo && node scripts/make-map.mjs
// 表示範囲を変えたら、出力される係数を src/data/places.ts の M に写す。
import fs from 'node:fs';
import * as topojson from 'topojson-client';
import { geoProjection, geoPath } from 'd3-geo';
const topo = JSON.parse(fs.readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)));
const land = topojson.feature(topo, topo.objects.land);
const C = Math.cos(25 * Math.PI / 180);
const W = 1000;
const [L0, L1, P0, P1] = [-12, 150, -7, 62]; // 経度・緯度の表示範囲
const proj = geoProjection((l, p) => [l * C, p]);
// 範囲の四隅がちょうど 0..W に収まるよう scale/translate を決める
const rad = Math.PI / 180;
const s = W / ((L1 - L0) * rad * C);
const H = Math.round((P1 - P0) * rad * s);
proj.scale(s).translate([-L0 * rad * C * s, P1 * rad * s]).clipExtent([[0, 0], [W, H]]);
const path = geoPath(proj).digits(1);
const d = path(land);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path fill="#DDD6C7" d="${d}"/></svg>`;
fs.writeFileSync('public/map/world.svg', svg);
// 経度・緯度 → 画像内の割合（%）に直す一次式の係数
const a = proj([0, 0]), b = proj([1, 1]);
console.log(JSON.stringify({ W, H, x0: a[0] / W, xk: (b[0] - a[0]) / W, y0: a[1] / H, yk: (b[1] - a[1]) / H }));
console.log('bytes', svg.length);
