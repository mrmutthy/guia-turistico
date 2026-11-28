import { appendFile, readFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'

async function collectFiles(directory, prefix = '') {
  const files = []
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- Diretório local do build; links simbólicos são rejeitados abaixo.
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const name = prefix ? `${prefix}/${entry.name}` : entry.name
    const path = resolve(directory, entry.name)
    if (entry.isSymbolicLink()) throw new Error('O build contém um link simbólico; deploy interrompido.')
    if (entry.isDirectory()) files.push(...await collectFiles(path, name))
    else if (entry.isFile()) {
      // eslint-disable-next-line security/detect-non-literal-fs-filename -- Caminho retornado pelo readdir do build, sem links simbólicos.
      files.push({ file: name, data: (await readFile(path)).toString('base64'), encoding: 'base64' })
    }
  }
  return files
}

export async function createDeploymentPayload(directory, projectId, commit) {
  if (!projectId) throw new Error('Configure VERCEL_PROJECT_ID.')
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- Entrada fixa do build selecionado pelo chamador.
  await readFile(resolve(directory, 'index.html'))
  const files = await collectFiles(directory)
  const payload = {
    name: 'guia-turistico',
    project: projectId,
    target: 'production',
    files,
    // Os arquivos já foram compilados pelo CI. A hospedagem serve a raiz estática.
    projectSettings: {
      framework: null,
      buildCommand: '',
      installCommand: '',
      outputDirectory: '.',
      rootDirectory: null,
    },
    meta: commit ? { validatedCommit: commit } : {},
  }
  if (Buffer.byteLength(JSON.stringify(payload)) > 4 * 1024 * 1024) {
    throw new Error('O build excede o limite local de 4 MiB para envio inline. Use upload por arquivo na API.')
  }
  return payload
}

async function deploy() {
  const token = process.env.VERCEL_TOKEN
  let orgId = process.env.VERCEL_ORG_ID
  if (!token) throw new Error('Configure o secret VERCEL_TOKEN no GitHub.')

  async function request(path, body, allowMissing = false) {
    const url = new URL(path, 'https://api.vercel.com')
    if (orgId) url.searchParams.set('teamId', orgId)
    const response = await fetch(url, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(30_000),
      redirect: 'error',
    })
    if (allowMissing && response.status === 404) return null
    if (!response.ok) throw new Error(`A API da Vercel respondeu HTTP ${response.status}. Confira acesso e configuração do projeto.`)
    return response.json()
  }

  if (!orgId) {
    const teamSlug = process.env.VERCEL_TEAM_SLUG
    if (!teamSlug) throw new Error('Configure a variável VERCEL_TEAM_SLUG no GitHub.')
    const { teams = [] } = await request('/v2/teams')
    orgId = teams.find((team) => team.slug === teamSlug)?.id
    if (!orgId) throw new Error('O token não tem acesso à equipe indicada em VERCEL_TEAM_SLUG.')
  }
  const projectReference = process.env.VERCEL_PROJECT_ID || 'guia-turistico'
  let project = await request(`/v9/projects/${encodeURIComponent(projectReference)}`, undefined, true)
  if (!project) {
    if (process.env.VERCEL_PROJECT_ID) throw new Error('O projeto indicado não foi encontrado na equipe.')
    project = await request('/v11/projects', {
      name: 'guia-turistico', framework: null, buildCommand: '', installCommand: '', outputDirectory: '.',
    })
    console.log('Projeto guia-turistico criado na equipe configurada.')
  }
  const payload = await createDeploymentPayload(resolve('dist'), project.id, process.env.GITHUB_SHA)
  let deployment = await request('/v13/deployments', payload)
  if (!deployment.id) throw new Error('A Vercel não retornou um identificador de deploy.')
  const id = deployment.id
  for (let attempt = 0; attempt < 100; attempt += 1) {
    if (deployment.readyState === 'READY') {
      const alias = deployment.alias?.find((item) => typeof item === 'string' && item.endsWith('.vercel.app'))
      const host = alias || deployment.url
      if (typeof host !== 'string' || !/^[a-z0-9.-]+\.vercel\.app$/i.test(host)) {
        throw new Error('A Vercel retornou uma URL inesperada.')
      }
      const url = `https://${host}`
      console.log(`Aplicação publicada: ${url}`)
      // eslint-disable-next-line security/detect-non-literal-fs-filename -- Arquivo de saída definido pelo runner do GitHub.
      if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `url=${url}\n`)
      if (process.env.GITHUB_STEP_SUMMARY) {
        // eslint-disable-next-line security/detect-non-literal-fs-filename -- Arquivo de resumo definido pelo runner do GitHub.
        await appendFile(process.env.GITHUB_STEP_SUMMARY, `### Deploy na Vercel\n\n[Aplicação publicada](${url})\n\nArtefato do commit: ${process.env.GITHUB_SHA || 'local'}\n`)
      }
      return
    }
    if (['ERROR', 'CANCELED'].includes(deployment.readyState)) {
      throw new Error(`Deploy encerrado com estado ${deployment.readyState}. Consulte os logs da Vercel.`)
    }
    await delay(3000)
    deployment = await request(`/v13/deployments/${encodeURIComponent(id)}`)
  }
  throw new Error('A Vercel não confirmou o deploy no prazo de cinco minutos.')
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  deploy().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
