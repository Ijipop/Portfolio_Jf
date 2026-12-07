import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import PublicChromeI18n from '@/components/public-v2/chrome/PublicChromeI18n'
import DemoPagerBar from '../DemoPagerBar'

const pathnameRef = { current: '/demos/studio' }

vi.mock('next/navigation', () => ({
  usePathname: () => pathnameRef.current,
}))

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode
    href: string
    className?: string
    'aria-label'?: string
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))

function renderPager() {
  return render(
    <PublicChromeI18n>
      <DemoPagerBar />
    </PublicChromeI18n>,
  )
}

describe('DemoPagerBar', () => {
  beforeEach(() => {
    pathnameRef.current = '/demos/studio'
  })

  it('expose prev / hub / next selon DEMOS_CATALOG', () => {
    renderPager()
    expect(screen.getByTestId('demo-pager-bar')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Précédente' })).toHaveAttribute(
      'href',
      '/demos/wellness',
    )
    expect(screen.getByRole('link', { name: 'Suivante' })).toHaveAttribute(
      'href',
      '/demos/spectacle',
    )
    expect(screen.getByRole('link', { name: /Toutes/ })).toHaveAttribute('href', '/demos')
    expect(screen.getByText('5 / 9')).toBeTruthy()
  })

  it('désactive précédente sur la première démo', () => {
    pathnameRef.current = '/demos/construction'
    renderPager()
    expect(screen.queryByRole('link', { name: 'Précédente' })).toBeNull()
    expect(screen.getByText('1 / 9')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Suivante' })).toHaveAttribute(
      'href',
      '/demos/restaurant',
    )
  })

  it('désactive suivante sur la dernière démo', () => {
    pathnameRef.current = '/demos/volt'
    renderPager()
    expect(screen.queryByRole('link', { name: 'Suivante' })).toBeNull()
    expect(screen.getByText('9 / 9')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Précédente' })).toHaveAttribute(
      'href',
      '/demos/galerie',
    )
  })

  it('ne rend rien hors d’une vitrine', () => {
    pathnameRef.current = '/demos'
    const { container } = renderPager()
    expect(container.querySelector('[data-testid="demo-pager-bar"]')).toBeNull()
  })
})
