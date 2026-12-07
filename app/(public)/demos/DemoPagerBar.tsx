'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/contexts/LanguageContext'
import { getDemoPager, type DemoThumbToken } from '@/lib/content/demos-catalog'
import { DEMO_PAGER_COPY } from './demoLabels'
import styles from './DemoPagerBar.module.css'

const DEMO_ID_RE = /^\/demos\/([^/]+)\/?$/

function demoIdFromPath(pathname: string): DemoThumbToken | null {
  const match = DEMO_ID_RE.exec(pathname)
  if (!match?.[1]) return null
  const pager = getDemoPager(match[1])
  return pager ? pager.current.id : null
}

/**
 * Dock fixe prev / hub / next — ordre = DEMOS_CATALOG.
 * Masqué hors d’une vitrine individuelle.
 */
export default function DemoPagerBar() {
  const pathname = usePathname() || ''
  const { locale } = useLanguage()
  const copy = DEMO_PAGER_COPY[locale === 'en' ? 'en' : 'fr']
  const id = demoIdFromPath(pathname)
  if (!id) return null

  const pager = getDemoPager(id)
  if (!pager) return null

  const positionLabel = copy.position(pager.index + 1, pager.total)

  return (
    <nav className={styles.bar} aria-label={copy.navAria} data-testid="demo-pager-bar">
      <div className={`${styles.side} ${styles.sideStart}`}>
        {pager.prev ? (
          <Link className={styles.link} href={pager.prev.href} aria-label={copy.previous}>
            <span aria-hidden>← </span>
            <span className={styles.labelFull}>{copy.previous}</span>
            <span className={styles.labelShort}>{copy.previousShort}</span>
          </Link>
        ) : (
          <span className={styles.disabled} aria-disabled="true">
            <span aria-hidden>← </span>
            <span className={styles.labelFull}>{copy.previous}</span>
            <span className={styles.labelShort}>{copy.previousShort}</span>
          </span>
        )}
      </div>

      <div className={styles.center}>
        <Link className={styles.hub} href="/demos">
          <span className={styles.labelFull}>{copy.all}</span>
          <span className={styles.labelShort}>{copy.allShort}</span>
        </Link>
        <span className={styles.position} aria-current="true">
          {positionLabel}
        </span>
      </div>

      <div className={`${styles.side} ${styles.sideEnd}`}>
        {pager.next ? (
          <Link className={styles.link} href={pager.next.href} aria-label={copy.next}>
            <span className={styles.labelFull}>{copy.next}</span>
            <span className={styles.labelShort}>{copy.nextShort}</span>
            <span aria-hidden> →</span>
          </Link>
        ) : (
          <span className={styles.disabled} aria-disabled="true">
            <span className={styles.labelFull}>{copy.next}</span>
            <span className={styles.labelShort}>{copy.nextShort}</span>
            <span aria-hidden> →</span>
          </span>
        )}
      </div>
    </nav>
  )
}
