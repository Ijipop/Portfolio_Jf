'use client'

import type { ReactNode } from 'react'
import PublicChromeI18n from '@/components/public-v2/chrome/PublicChromeI18n'
import DemoPagerBar from './DemoPagerBar'
import styles from './DemoPagerBar.module.css'

/**
 * Shell client : réserve l’espace bas + dock fixe + i18n local à la barre.
 */
export default function DemoPagerShell({ children }: { children: ReactNode }) {
  return (
    <PublicChromeI18n>
      <div className={styles.shell}>
        {children}
        <div className={styles.spacer} aria-hidden />
        <DemoPagerBar />
      </div>
    </PublicChromeI18n>
  )
}
