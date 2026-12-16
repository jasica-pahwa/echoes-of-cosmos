import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import PlanetExplorer from './PlanetExplorer.jsx'

describe('PlanetExplorer', () => {
  it('shows the heading, all eight planets, and the comparison link', () => {
    render(
      <MemoryRouter>
        <PlanetExplorer />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Explore the Planets' })).toBeInTheDocument()

    const planetGrid = document.querySelector('.planet-grid')
    expect(planetGrid).not.toBeNull()
    const planetNames = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']
    for (const name of planetNames) {
      expect(within(planetGrid).getByRole('heading', { name })).toBeInTheDocument()
    }

    expect(screen.getByRole('link', { name: /compare two planets/i })).toHaveAttribute('href', '/planet-comparison')
  })
})
