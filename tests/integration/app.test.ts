import request from 'supertest'
import { describe, it } from 'vitest'
import app from '../../src/app.js'
import { readFileSync } from 'node:fs'

describe('API Express', () => {
  it('renvoie le message d’accueil', async () => {
    await request(app)
      .get('/')
      .expect(200, { message: 'CI/CD M1 API' })
  })

  it('indique que le service répond', async () => {
    await request(app)
      .get('/health')
      .expect(200, { status: 'ok' })
  })

  it('renvoie la version déclarée dans package.json', async () => {
  const packageFile = new URL('../../package.json', import.meta.url)
  const { version } = JSON.parse(readFileSync(packageFile, 'utf8')) as {
    version: string
  }

  await request(app)
    .get('/version')
    .expect(200, { version })
})
})