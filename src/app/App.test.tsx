import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the public landing page at the root route', () => {
    render(<App />)
    expect(screen.getByText(/Ubi disciplina, ibi libertas/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /62 Lower Holdings/i })).toBeInTheDocument()
  })
})
