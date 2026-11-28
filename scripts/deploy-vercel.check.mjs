/* eslint-disable security/detect-non-literal-fs-filename -- Todos os caminhos pertencem ao diretório temporário gerado pelo próprio teste. */
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve, sep } from 'node:path'
import { test } from 'node:test'
import { createDeploymentPayload } from './deploy-vercel.mjs'

async function fixture(t) {
  const prefix = join(tmpdir(), 'guia-deploy-')
  const directory = await mkdtemp(prefix)
  t.after(async () => {
    if (!resolve(directory).startsWith(resolve(tmpdir()) + sep) || !directory.startsWith(prefix)) {
      throw new Error('Diretório temporário inesperado.')
    }
    await rm(directory, { recursive: true, force: true })
  })
  return directory
}

test('publica somente o build com os mesmos bytes e sem um novo build remoto', async (t) => {
  const directory = await fixture(t)
  const dist = join(directory, 'dist')
  await mkdir(join(dist, 'assets'), { recursive: true })
  await writeFile(join(dist, 'index.html'), '<h1>Explora Paris</h1>')
  await writeFile(join(dist, 'assets', 'app.js'), 'console.log("Paris")')
  await writeFile(join(directory, '.env'), 'EXEMPLO=fora-do-build')

  const payload = await createDeploymentPayload(dist, 'prj_exemplo', 'commit-validado')
  assert.equal(payload.target, 'production')
  assert.equal(payload.project, 'prj_exemplo')
  assert.equal(payload.meta.validatedCommit, 'commit-validado')
  assert.equal(payload.projectSettings.buildCommand, '')
  assert.equal(payload.projectSettings.installCommand, '')
  assert.equal(payload.projectSettings.framework, null)
  assert.deepEqual(payload.files.map((file) => file.file).sort(), ['assets/app.js', 'index.html'])
  for (const file of payload.files) {
    assert.equal(file.encoding, 'base64')
    assert.deepEqual(Buffer.from(file.data, 'base64'), await readFile(join(dist, file.file)))
  }
})

test('interrompe a preparação quando falta index.html', async (t) => {
  const directory = await fixture(t)
  await assert.rejects(createDeploymentPayload(directory, 'prj_exemplo'), { code: 'ENOENT' })
})

test('interrompe a preparação quando falta o identificador do projeto', async (t) => {
  const directory = await fixture(t)
  await assert.rejects(createDeploymentPayload(directory, ''), /VERCEL_PROJECT_ID/)
})
