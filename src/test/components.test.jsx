import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { GameCard } from '../components/GameCard'
import { PageHeader } from '../components/PageHeader'
import { LoadingState } from '../components/LoadingState'

const game = {
  id: 'test-game',
  title: 'Test Adventure',
  genre: 'Adventure',
  platform: 'PC',
  rating: 4.8,
  image: 'https://example.com/game.jpg',
  description: 'Описание тестовой игры',
}

describe('component tests', () => {
  it('renders card content and favorite state', () => {
    render(
      <MemoryRouter>
        <GameCard game={game} isSaved={true} onToggleFavorite={vi.fn()} />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: 'Test Adventure' })).toBeInTheDocument()
    expect(screen.getByText('Описание тестовой игры')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'В избранном ✓' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('renders compound PageHeader parts', () => {
    render(
      <PageHeader>
        <PageHeader.Title id="test-heading">Тестовый заголовок</PageHeader.Title>
        <PageHeader.Description>Тестовое описание</PageHeader.Description>
      </PageHeader>
    )

    expect(screen.getByRole('heading', { name: 'Тестовый заголовок' })).toBeInTheDocument()
    expect(screen.getByText('Тестовое описание')).toBeInTheDocument()
  })

  it('announces loading state as a status', () => {
    render(<LoadingState>Загрузка тестовых данных...</LoadingState>)

    expect(screen.getByRole('status')).toHaveTextContent('Загрузка тестовых данных...')
  })
})
