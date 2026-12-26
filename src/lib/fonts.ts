import { Bricolage_Grotesque } from 'next/font/google'
import localFont from 'next/font/local'

// ─── Fonts ──────────────────────────────────────────────────────────────────
//
// Two families, one per script. Bricolage Grotesque carries the Latin text:
// its width axis lets the name be set tall and condensed in the hero, and its
// slightly wonky shapes keep the page from feeling corporate. Bahij Janna
// carries Sorani, and covers the Kurdish-specific letters (ڕ ڵ ێ ۆ ە). Both
// sit in one font stack, so mixed-script text such as "Vue" inside a Sorani
// sentence picks the right face per glyph.
//
// The Open Graph images still render with the Poppins files in
// /public/fonts (see lib/og.tsx), since they can't use next/font.

export const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
  variable: '--font-bricolage',
  display: 'swap',
})

// Only two weights exist, so the browser maps 500 to Regular and 600+ to Bold.
export const bahijJanna = localFont({
  src: [
    { path: './bahij-janna/BahijJanna-Regular.woff', weight: '400', style: 'normal' },
    { path: './bahij-janna/BahijJanna-Bold.woff', weight: '700', style: 'normal' },
  ],
  variable: '--font-arabic',
  display: 'swap',
  // Sits first in the stack, limited to Arabic script: after Bricolage, its
  // Arial metric fallback would claim the Arabic glyphs before this loads.
  declarations: [
    {
      prop: 'unicode-range',
      value: 'U+0600-06FF, U+0750-077F, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF',
    },
  ],
  adjustFontFallback: false,
})
