import request from 'supertest'
import { describe, it } from 'vitest'
import app from '../../src/app.js'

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
})