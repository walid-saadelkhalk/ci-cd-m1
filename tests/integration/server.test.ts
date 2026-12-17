import { afterEach, expect, it, vi } from 'vitest'

const { listen } = vi.hoisted(() => ({
  listen: vi.fn((_port: number, _host: string, onListening: () => void) => {
    onListening()
  }),
}))

vi.mock('../../src/app.ts', () => ({
  default: { listen },
}))

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
  listen.mockClear()
})

it('utilise le port 3000 par défaut', async () => {
  vi.stubEnv('PORT', undefined)

  await import('../../src/server.ts')

  expect(listen).toHaveBeenCalledWith(3000, '127.0.0.1', expect.any(Function))
})

it('démarre le serveur sur le port configuré', async () => {
  vi.stubEnv('PORT', '4321')

  await import('../../src/server.ts')

  expect(listen).toHaveBeenCalledWith(4321, '127.0.0.1', expect.any(Function))
})