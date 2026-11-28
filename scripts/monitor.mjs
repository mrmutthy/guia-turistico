import assert from 'node:assert/strict'
import { appendFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'

export const PUBLIC_URL = 'https://guia-turistico-ecru.vercel.app/'

export function validateMonitorUrl(value = PUBLIC_URL) {
  const url = new URL(value)
  if (url.origin !== new URL(PUBLIC_URL).origin || url.username || url.password || url.search || url.hash) {
    throw new Error('O monitor aceita somente URLs públicas deste guia, sem credenciais, query ou fragmento.')
  }
  return url.href
}

async function runMonitor() {
  await mkdir('monitor-reports', { recursive: true })
  const report = { status: 'failure', checkedAt: new Date().toISOString(), url: PUBLIC_URL, attempts: [] }
  try {
    report.url = validateMonitorUrl(process.env.MONITOR_URL || PUBLIC_URL)
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      const result = { attempt, checkedAt: new Date().toISOString() }
      const started = Date.now()
      let browser
      let page
      try {
        browser = await chromium.launch({ timeout: 30_000 })
        const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
        page = await context.newPage()
        page.setDefaultTimeout(10_000)
        const pageErrors = []
        page.on('pageerror', (error) => pageErrors.push(error.message))
        const response = await page.goto(report.url, { waitUntil: 'domcontentloaded', timeout: 25_000 })
        result.httpStatus = response?.status()
        assert.equal(result.httpStatus, 200, `A página respondeu HTTP ${result.httpStatus ?? 'sem resposta'}.`)
        await page.getByRole('heading', { name: 'Explore a cidade', exact: true }).waitFor({ state: 'visible' })
        assert.equal(await page.title(), 'Explora Paris | Guia turístico')
        await page.getByRole('heading', { name: 'Museu do Louvre', exact: true }).waitFor({ state: 'visible' })
        const initialCount = await page.getByRole('article').count()
        assert.ok(initialCount > 0, 'A lista de atrações está vazia.')

        await page.getByRole('searchbox').fill('louvre')
        await page.getByRole('status').filter({ hasText: '1 lugar encontrado' }).waitFor({ state: 'visible' })
        assert.equal(await page.getByRole('article').count(), 1, 'A busca não filtrou as atrações.')
        await page.getByRole('heading', { name: 'Museu do Louvre', exact: true }).waitFor({ state: 'visible' })
        await page.getByRole('button', { name: 'Limpar filtros', exact: true }).click()
        const resultText = `${initialCount} ${initialCount === 1 ? 'lugar encontrado' : 'lugares encontrados'}`
        await page.getByRole('status').filter({ hasText: resultText }).waitFor({ state: 'visible' })
        assert.equal(await page.getByRole('article').count(), initialCount, 'A limpeza não restaurou as atrações.')
        assert.deepEqual(pageErrors, [], 'A aplicação apresentou erro de JavaScript.')
        result.status = 'success'
        result.attractions = initialCount
        report.status = 'success'
        console.log(`Tentativa ${attempt}: disponível; HTTP 200, React renderizado e busca funcional.`)
      } catch (error) {
        result.status = 'failure'
        result.error = error.message
        console.error(`Tentativa ${attempt}: falha — ${error.message}`)
        if (page && !page.isClosed()) {
          try {
            const screenshot = `monitor-reports/falha-${attempt}.png`
            await page.screenshot({ path: screenshot, fullPage: true, timeout: 5000 })
            result.screenshot = screenshot
          } catch {
            result.screenshot = 'Captura indisponível nesta falha.'
          }
        }
      } finally {
        if (browser) await browser.close().catch(() => {})
        result.durationMs = Date.now() - started
        report.attempts.push(result)
      }
      if (report.status === 'success') break
      if (attempt < 3) await delay(5000)
    }
  } catch (error) {
    report.error = error.message
    console.error(error.message)
  } finally {
    report.finishedAt = new Date().toISOString()
    await writeFile('monitor-reports/result.json', JSON.stringify(report, null, 2) + '\n')
    if (process.env.GITHUB_STEP_SUMMARY) {
      const status = report.status === 'success' ? 'Disponível e funcional' : 'Falha de disponibilidade ou funcionamento'
      // eslint-disable-next-line security/detect-non-literal-fs-filename -- Arquivo de resumo definido pelo runner do GitHub.
      await appendFile(process.env.GITHUB_STEP_SUMMARY, `### Monitoramento\n\n**${status}**\n\nURL: ${report.url}\n\nVerificação (UTC): ${report.checkedAt}\n\nTentativas: ${report.attempts.length}\n\nConsulte o artefato monitoramento para detalhes e capturas disponíveis.\n`)
    }
  }
  if (report.status !== 'success') process.exitCode = 1
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  runMonitor().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
