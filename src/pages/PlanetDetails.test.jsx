import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import planetFacts from '../data/PlanetFacts.js'
import PlanetDetails from './PlanetDetails.jsx'

function renderPlanet(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/planets/:planetName" element={<PlanetDetails />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('PlanetDetails', () => {
  it('shows the details for the planet in the route', () => {
    renderPlanet('/planets/mars')

    expect(screen.getByRole('heading', { level: 1, name: 'Mars' })).toBeInTheDocument()
    expect(screen.getByText(/the red planet, with ancient landscapes/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Secrets of Mars' })).toBeInTheDocument()
  })

  it('shows a not found message for an invalid planet route', () => {
    renderPlanet('/planets/pluto')

    expect(screen.getByRole('heading', { name: 'Planet not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /back to planets/i })).toHaveAttribute('href', '/planets')
  })

  it('reveals a cosmic discovery when its button is clicked', async () => {
    const user = userEvent.setup()
    renderPlanet('/planets/mars')

    await user.click(screen.getByRole('button', { name: /discover a cosmic secret/i }))

    expect(screen.getByText('✧ YOUR COSMIC DISCOVERY')).toBeInTheDocument()
    expect(planetFacts.mars.facts.some((fact) => screen.queryAllByText(fact).length > 0)).toBe(true)
  })
})
