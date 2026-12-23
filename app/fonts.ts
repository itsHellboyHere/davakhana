import localFont from 'next/font/local';

export const anek = localFont({
  src: './fonts/anek-latin.woff2', weight: '100 800', variable: '--anek', display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
});

// Only the rupee sign and accented letters come from this file.
export const anekExt = localFont({
  src: './fonts/anek-latin-ext.woff2', weight: '100 800', variable: '--anek-ext', display: 'swap', preload: false, adjustFontFallback: false,
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }, { prop: 'unicode-range', value: 'U+0100-02BA, U+1E00-1E9F, U+20A0-20C0' }],
});
