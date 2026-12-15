import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import { SubmitGamePage } from '../pages/SubmitGamePage'
import { CatalogPage } from '../pages/CatalogPage'
import * as gamesApi from '../services/gamesApi'

const games = [
  {
    id: 'elder-one',
    title: 'Elder One',
    genre: 'RPG',
    platform: 'PC',
    rating: 4.9,
    releaseYear: 2024,
    developer: 'Test Studio',
    image: 'https://example.com/elder.jpg',
    description: 'Описание первой тестовой игры',
  },
  {
    id: 'racer-two',
    title: 'Racer Two',
    genre: 'Action',
    platform: 'PS5',
    rating: 4.2,
    releaseYear: 2023,
    developer: 'Test Studio',
    image: 'https://example.com/racer.jpg',
    description: 'Описание второй тестовой игры',
  },
]

beforeEach(() => {
  vi.spyOn(gamesApi, 'fetchGames').mockResolvedValue({ games, source: 'test' })
})

describe('user interactions', () => {
  it('validates and submits the add-game form', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <AppProvider>
          <SubmitGamePage />
        </AppProvider>
      </MemoryRouter>
    )

    await user.type(screen.getByLabelText(/Название игры/i), 'Новая игра')
    await user.type(screen.getByLabelText(/Ссылка на обложку/i), 'не-url')
    await user.type(screen.getByLabelText(/Описание/i), 'Подробное описание тестовой игры')
    await user.click(screen.getByRole('button', { name: 'Сохранить игру' }))

    expect(await screen.findByText(/корректный URL/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Ссылка на обложку/i)).toHaveAttribute('aria-invalid', 'true')

    await user.clear(screen.getByLabelText(/Ссылка на обложку/i))
    await user.click(screen.getByRole('button', { name: 'Сохранить игру' }))

    expect(await screen.findByText(/успешно сохранена/i)).toBeInTheDocument()
  })

  it('filters catalog and adds a game to favorites', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <AppProvider>
          <CatalogPage />
        </AppProvider>
      </MemoryRouter>
    )

    await screen.findByText('Elder One')

    await user.type(screen.getByLabelText('Поиск'), 'Racer')

    expect(screen.getByText('Racer Two')).toBeInTheDocument()
    expect(screen.queryByText('Elder One')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'В избранное' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'В избранном ✓' })).toHaveAttribute('aria-pressed', 'true')
    })
  })
})
