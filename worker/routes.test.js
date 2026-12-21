import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './media.js'

for (const path of ['/branding', '/branding/']) test(`Designer alias ${path}`, async () => {
  let actual
  const response = await worker.fetch(new Request('https://dealmeida.me' + path + '?case=checksy'), { ASSETS: { fetch: async (request) => { actual = new URL(request.url); return new Response('designer') } } })
  assert.equal(actual.pathname, '/')
  assert.equal(actual.search, '?case=checksy')
  assert.equal(await response.text(), 'designer')
})

const redirects = [
  ['/product-design', '/?open=safari&case=fastgovbid'],
  ['/product-design/', '/?open=safari&case=fastgovbid'],
  ['/product-design/work/fastgovbid', '/?open=safari&case=fastgovbid'],
  ['/product-design/work/fastgovbid/', '/?open=safari&case=fastgovbid'],
  ['/product-design/assets/documents/joao-de-almeida-resume.pdf', '/?open=safari&case=fastgovbid'],
  ['/product-design/404.html', '/?open=safari&case=fastgovbid'],
  ['/dev', '/?open=safari'],
  ['/dev/', '/?open=safari'],
  ['/dev/cloud-optimizer.html', '/?open=safari&case=cloud-optimizer'],
  ['/dev/casaos-mcp.html', '/?open=safari&case=casaos-mcp'],
  ['/dev/bunker-outreach.html', '/?open=safari&case=bunker-outreach'],
  ['/dev/assets', '/?open=safari&case=bunker-outreach'],
  ['/dev/assets/bunker-demo.html', '/?open=safari&case=bunker-outreach'],
  ['/dev/resume', '/?open=textedit'],
  ['/dev/resume/', '/?open=textedit'],
  ['/dev/resume/joao-software-developer-hydra.pdf', '/?open=textedit'],
  ['/dev/cv.html', '/?open=textedit'],
  ['/dev/cv.pdf', '/?open=textedit'],
]
for (const [path, target] of redirects) test(`Retired ${path} → ${target}`, async () => {
  let assetCalled = false
  const response = await worker.fetch(new Request('https://dealmeida.me' + path), { ASSETS: { fetch: async () => { assetCalled = true; return new Response('asset') } } })
  assert.equal(response.status, 301)
  assert.equal(response.headers.get('Location'), target)
  assert.equal(assetCalled, false)
})

test('HEAD redirects without touching assets', async () => {
  const response = await worker.fetch(new Request('https://dealmeida.me/product-design/', { method: 'HEAD' }), { ASSETS: { fetch: async () => new Response('asset') } })
  assert.equal(response.status, 301)
  assert.equal(response.headers.get('Location'), '/?open=safari&case=fastgovbid')
})

for (const path of ['/', '/index.html', '/cases/fastgovbid/proposal-editor.webp', '/dev/unknown.html', '/product-designx', '/devops']) test(`Pass through ${path}`, async () => {
  let actual
  const response = await worker.fetch(new Request('https://dealmeida.me' + path), { ASSETS: { fetch: async (request) => { actual = new URL(request.url).pathname; return new Response('ok') } } })
  assert.equal(actual, path)
  assert.equal(response.status, 200)
})
