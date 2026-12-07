/** Lien secondaire hero / header des vitrines → hub `/demos` (legacy, progressivement retiré). */
export const DEMOS_HUB_LINK_LABEL = 'Retour aux démos'

export type DemoPagerCopy = {
  previous: string
  previousShort: string
  next: string
  nextShort: string
  all: string
  allShort: string
  position: (index: number, total: number) => string
  navAria: string
}

export const DEMO_PAGER_COPY = {
  fr: {
    previous: 'Précédente',
    previousShort: 'Préc.',
    next: 'Suivante',
    nextShort: 'Suiv.',
    all: 'Toutes les démos',
    allShort: 'Toutes',
    position: (index, total) => `${index} / ${total}`,
    navAria: 'Parcours des démonstrations',
  },
  en: {
    previous: 'Previous',
    previousShort: 'Prev',
    next: 'Next',
    nextShort: 'Next',
    all: 'All demos',
    allShort: 'All',
    position: (index, total) => `${index} / ${total}`,
    navAria: 'Demo gallery navigation',
  },
} as const satisfies Record<'fr' | 'en', DemoPagerCopy>
