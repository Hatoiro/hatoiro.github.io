// ページの言語に合わせて、日本語（site.ts）か英語（site.en.ts）の中身を返す
import * as ja from './site';
import * as en from './site.en';
import type { Lang } from '../i18n';
export const content = (lang: Lang) => (lang === 'en' ? en : ja);
