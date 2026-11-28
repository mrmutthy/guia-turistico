import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PUBLIC_URL, validateMonitorUrl } from './monitor.mjs'

test('usa a URL pública do guia e permite um caminho para demonstrar indisponibilidade', () => {
  assert.equal(validateMonitorUrl(), PUBLIC_URL)
  assert.equal(validateMonitorUrl(`${PUBLIC_URL}monitoramento-indisponivel`), `${PUBLIC_URL}monitoramento-indisponivel`)
})

test('rejeita sites externos, HTTP e endereços internos', () => {
  for (const url of ['https://example.com/', 'http://guia-turistico-ecru.vercel.app/', 'http://127.0.0.1/']) {
    assert.throws(() => validateMonitorUrl(url), /somente URLs públicas/)
  }
})

test('rejeita credenciais e parâmetros na URL', () => {
  for (const url of [PUBLIC_URL + '?token=exemplo', PUBLIC_URL + '#fragmento', 'https://usuario:senha@guia-turistico-ecru.vercel.app/']) {
    assert.throws(() => validateMonitorUrl(url), /sem credenciais/)
  }
})
