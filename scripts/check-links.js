// Run with node scripts/check-links.js from the repository root.
const fs = require('node:fs')
const { execFileSync } = require('node:child_process')

function check(files, read) {
  const errors = new Set()
  let pages = 0, links = 0, placeholders = 0
  for (const file of files) {
    if (!/\.(html|css)$/.test(file)) continue
    if (file.endsWith('.html')) pages++
    const source = read(file).replace(/<!--[\s\S]*?-->/g, '')
    const refs = /(?:\b(?:href|src|poster)\s*=\s*["']|url\(\s*["']?)([^"')\n]+)["')]/gi
    for (const [, raw] of source.matchAll(refs)) {
      if (raw === '#') { placeholders++; continue }
      const ref = raw.replace(/^https?:\/\/(?:www\.)?globalmix\.network(?:\/|$)/i, '/')
      if (/^(?:[\w+.-]+:|\/\/)|[{}$]/.test(ref)) continue
      const [url, hash] = ref.split('#')
      const path = url.split('?')[0]
      const parts = path.startsWith('/') ? [] : file.split('/').slice(0,-1)
      for (const part of path.split('/')) {
        if (part === '..') parts.pop()
        else if (part && part !== '.') parts.push(decodeURIComponent(part))
      }
      const key = path ? parts.join('/') || 'index.html' : file
      const target = [key, key + '/index.html', key + '.html'].find(x => files.has(x))
      links++
      if (!target) errors.add(file + ' -> ' + raw)
      else if (hash && target.endsWith('.html') &&
        !['"', "'"].some(q => read(target).includes('id=' + q + hash + q))) {
        errors.add(file + ' -> ' + raw)
      }
    }
  }
  // Portfolio slides are assembled in JavaScript, outside literal src attributes.
  const gallery = read('cristhian-gassmann.html').match(/const groups=\[([\s\S]*?)\];/)
  if (!gallery) errors.add('Update the Cristhian gallery check after markup changes')
  else for (const [, name] of gallery[1].matchAll(/'([^']+)'/g)) {
    const ext = ['miamix','globalmix','kristal-jungle','azulik'].includes(name) ? '.jpg' : '.jpeg'
    const image = 'images/cristhian-gassmann/gassmann-' + name + ext
    if (!files.has(image)) errors.add('Missing gallery image ' + image)
    links++
  }
  return { pages, links, placeholders, errors: [...errors] }
}

const files = new Set(execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0').filter(file => file && !file.startsWith('node_modules/') && fs.existsSync(file)))
const result = check(files, file => fs.readFileSync(file, 'utf8'))
console.log(result)
if (result.errors.length) process.exitCode = 1
