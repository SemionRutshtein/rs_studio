import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { describe, test, expect, beforeAll, vi } from 'vitest'
import Cases from '../sections/Cases'
import CaseStudy from '../pages/CaseStudy'
import { CASES } from '../data/cases'

beforeAll(() => {
  // jsdom has no canvas or scrollTo
  HTMLCanvasElement.prototype.getContext = vi.fn(() => null)
  window.scrollTo = vi.fn()
})

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Cases />} />
        <Route path="/cases/:slug" element={<CaseStudy />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('Cases section', () => {
  test('lists every case', () => {
    renderAt('/')
    CASES.forEach((c) => {
      expect(screen.getByText(c.title)).toBeInTheDocument()
    })
  })

  test('opening a panel shows a link to the full case', async () => {
    renderAt('/')
    const first = CASES[0]
    const header = screen.getByText(first.title).closest('.panel-header')
    expect(header).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(header)
    expect(header).toHaveAttribute('aria-expanded', 'true')
    const links = screen.getAllByRole('link', { name: /read the full case/i })
    expect(links.map((l) => l.getAttribute('href'))).toContain(`/cases/${first.slug}`)
  })
})

describe('Case study page', () => {
  test.each(CASES.map((c) => [c.slug, c]))('renders %s', (slug, c) => {
    renderAt(`/cases/${slug}`)
    expect(screen.getByRole('heading', { level: 1, name: c.title })).toBeInTheDocument()
    expect(screen.getByText(c.problem)).toBeInTheDocument()
    c.results.forEach((r) => expect(screen.getByText(r)).toBeInTheDocument())
  })

  test('unknown slug shows not found', () => {
    renderAt('/cases/nope')
    expect(screen.getByText(/case not found/i)).toBeInTheDocument()
  })
})
