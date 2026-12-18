import request from 'supertest'
import { afterEach, describe, it, vi } from 'vitest'
import app from '../../src/app.js'
import { readFileSync } from 'node:fs'

const packageFile = new URL('../../package.json', import.meta.url)
const { version } = JSON.parse(readFileSync(packageFile, 'utf8')) as {
  version: string
}

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('API Express', () => {
  it('renvoie le message d’accueil', async () => {
    await request(app).get('/').expect(200, { message: 'CI/CD M1 API' })
  })

  it('indique que le service répond', async () => {
    await request(app).get('/health').expect(200, { status: 'ok' })
  })

  it('renvoie la version et l’environnement développement par défaut', async () => {
    vi.stubEnv('APP_ENV', undefined)

    await request(app)
      .get('/version')
      .expect(200, { version, environment: 'development' })
  })

  it('renvoie l’environnement défini par APP_ENV', async () => {
    vi.stubEnv('APP_ENV', 'production')

    await request(app)
      .get('/version')
      .expect(200, { version, environment: 'production' })
  })
})