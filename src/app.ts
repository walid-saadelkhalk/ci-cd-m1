import express from 'express'
import { readFileSync } from 'node:fs'

const packageFile = new URL('../package.json', import.meta.url)
const packageContent = readFileSync(packageFile, 'utf8')
const { version } = JSON.parse(packageContent) as { version: string }
const app = express()

app.get('/', (_request, response) => {
  response.json({ message: 'CI/CD M1 API' })
})

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.get('/version', (_request, response) => {
  response.json({ version, environment: process.env.APP_ENV ?? 'development' })
})

export default app