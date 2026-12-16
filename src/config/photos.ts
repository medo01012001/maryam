/**
 * PHOTO CONFIGURATION
 * ------------------------------------------------------------
 * Every photo is declared once here. To swap one: put the file in
 * /public/photos, update src/width/height (real pixels, after resizing),
 * and adjust `focus` (CSS object-position) so her face stays in frame.
 *
 * Originals stay untouched in the parent folder (C:\design graphique\Projects\maryam).
 * Near-duplicate shots were left out on purpose; only one photo per setting:
 *   maryam-stage.jpg      ← WhatsApp Image 2026-12-11 at 09.11.56 (4).jpeg
 *   maryam-blue-dress.jpg ← WhatsApp Image 2026-12-11 at 09.11.56 (3).jpeg
 *   maryam-garden.jpg     ← WhatsApp Image 2026-12-11 at 09.11.55.jpeg
 *   maryam-smile.jpg      ← WhatsApp Image 2026-12-11 at 09.11.55 (2).jpeg
 *   maryam-mirror.jpg     ← WhatsApp Image 2026-12-11 at 09.11.57.jpeg
 */

const base = import.meta.env.BASE_URL

export type Media = {
  id: string
  kind: 'image' | 'video'
  src: string
  poster?: string
  width: number
  height: number
  alt: string
  focus: string
  caption: string
  captionAr?: string
}

export const media: Record<string, Media> = {
  stage: {
    id: 'stage',
    kind: 'image',
    src: `${base}photos/maryam-stage.jpg`,
    width: 1050,
    height: 1400,
    alt: 'Maryam debout sur une scène, en tailleur marron, badge autour du cou',
    focus: '50% 25%',
    caption: 'On stage',
    captionAr: 'فوق الستاج',
  },
  smile: {
    id: 'smile',
    kind: 'image',
    src: `${base}photos/maryam-smile.jpg`,
    width: 787,
    height: 1400,
    alt: 'Selfie de Maryam souriante, foulard bordeaux',
    focus: '60% 30%',
    caption: 'That smile',
    captionAr: 'ضحكة',
  },
  blueDress: {
    id: 'blueDress',
    kind: 'image',
    src: `${base}photos/maryam-blue-dress.jpg`,
    width: 960,
    height: 1280,
    alt: 'Maryam en robe bleue, debout dans une allée',
    focus: '50% 30%',
    caption: 'In blue',
    captionAr: 'بالأزرق',
  },
  garden: {
    id: 'garden',
    kind: 'image',
    src: `${base}photos/maryam-garden.jpg`,
    width: 1100,
    height: 1100,
    alt: 'Maryam sur une passerelle entre les arbres',
    focus: '45% 40%',
    caption: 'Among the trees',
    captionAr: 'بين الشجر',
  },
  mirror: {
    id: 'mirror',
    kind: 'image',
    src: `${base}photos/maryam-mirror.jpg`,
    width: 960,
    height: 1280,
    alt: 'Selfie miroir de Maryam en robe bleue',
    focus: '45% 30%',
    caption: 'Mirror check',
    captionAr: 'أناقة',
  },
}

/** Order used by the lightbox (swipe through all of them). */
export const allMedia = [media.stage, media.smile, media.blueDress, media.garden, media.mirror]

/** Hero photo + the four photos on the commit graph (no photo used twice). */
export const placements = {
  hero: 'stage',
  commits: ['smile', 'blueDress', 'garden', 'mirror'],
} as const

export const pick = (id: string) => media[id]
