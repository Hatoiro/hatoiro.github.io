import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { lastmod } from './scripts/lastmod.mjs';

// hatoiro.github.io is a GitHub "user site": this repo is served from the domain root.
// Other repos (e.g. quiet-flight) keep working at hatoiro.github.io/<repo>/.
export default defineConfig({
  site: 'https://hatoiro.github.io',
  build: { format: 'directory' },
  integrations: [sitemap({ i18n: { defaultLocale: 'ja', locales: { ja: 'ja-JP', en: 'en-US' } }, filter: (page) => !/\/(photos|podcast|about|lab)\/$/.test(page) && !page.includes('/404'), serialize: (item) => ({ ...item, lastmod: lastmod(item.url) }) })],
  // 部屋の名前に合わせて URL を変えたので、古い URL は新しい部屋へ案内する
  // 読み込んでよい場所を決める（Content Security Policy）。各ページの <meta> に入る。
  // スクリプトとスタイルはサイトの中のもの（と、ビルド時に計算したハッシュ）だけ。外から読むのは画像と解析の送信先だけ
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://i.ytimg.com https://assets.st-note.com https://hatoiro.goatcounter.com",
        "connect-src 'self' https://hatoiro.goatcounter.com",
        "font-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
        "upgrade-insecure-requests",
      ],
      scriptDirective: { resources: ["'self'"] },
      // style="…" で位置や色を渡しているところがあるので、属性のスタイルだけは許す
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  redirects: { '/photos': '/darkroom', '/podcast': '/studyroom', '/about': '/front-room', '/lab': '/#lab', '/en/lab': '/en/#lab' },
});
