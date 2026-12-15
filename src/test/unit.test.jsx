import { afterEach, describe, expect, it, vi } from 'vitest'
import { isValidHttpUrl } from '../utils/formValidation'
import { fetchGames, fetchGameById } from '../services/gamesApi'

afterEach(() => {
  vi.unstubAllGlobals()
  window.localStorage.clear()
})

describe('unit tests', () => {
  it('accepts an empty image URL or a valid HTTP URL', () => {
    expect(isValidHttpUrl('')).toBe(true)
    expect(isValidHttpUrl('https://example.com/game.jpg')).toBe(true)
    expect(isValidHttpUrl('ftp://example.com/game.jpg')).toBe(false)
  })

  it('returns a fallback catalog when the REST API fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))

    const result = await fetchGames()

    expect(result.source).toBe('fallback')
    expect(result.games).toHaveLength(40)

    const uniqueTitles = new Set(result.games.map((game) => game.title.toLowerCase()))
    expect(uniqueTitles.size).toBe(40)
    expect(result.errorMessage).toContain('недоступен')
  })

  it('finds a game by id from the combined catalog', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue([]),
    }))

    const found = await fetchGameById('elden-ring')

    expect(found.title).toBe('Elden Ring')
  })
})
