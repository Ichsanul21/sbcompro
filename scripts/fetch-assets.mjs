// One-off asset fetcher: downloads licensed Pexels photos and builds optimized WebP files.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const imgDir = join(root, 'public', 'images')
const tmpDir = join(root, '.asset-cache')
await mkdir(imgDir, { recursive: true })
await mkdir(tmpDir, { recursive: true })

const photos = [
  { name: 'hero', id: '39167763', width: 1700, quality: 78 },
  { name: 'overview', id: '12357747', width: 1000, quality: 80 },
  { name: 'history', id: '262353', width: 1100, quality: 80 },
  { name: 'service-build', id: '39483590', width: 1000, quality: 82 },
  { name: 'service-repair', id: '39996857', width: 1000, quality: 82 },
  { name: 'service-docking', id: '35437550', width: 1000, quality: 82 },
  { name: 'service-conversion', id: '3277769', width: 1000, quality: 82 },
  { name: 'business-bg', id: '16520011', width: 1700, quality: 76 },
  { name: 'competencies-strip', id: '29690177', width: 1700, quality: 78 },
  { name: 'achievements', id: '35458829', width: 1100, quality: 80 },
  { name: 'quality-bg', id: '10726228', width: 1700, quality: 76 },
  { name: 'closing-1', id: '33354905', width: 900, quality: 80 },
  { name: 'closing-2', id: '33355696', width: 900, quality: 80 },
  { name: 'closing-3', id: '37479298', width: 900, quality: 80 },
]

for (const photo of photos) {
  const raw = join(tmpDir, `${photo.id}.jpg`)
  if (!existsSync(raw)) {
    const url = `https://images.pexels.com/photos/${photo.id}/pexels-photo-${photo.id}.jpeg?auto=compress&cs=tinysrgb&w=2400`
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) throw new Error(`Failed ${photo.id}: ${res.status}`)
    await writeFile(raw, Buffer.from(await res.arrayBuffer()))
  }
  const out = join(imgDir, `${photo.name}.webp`)
  const info = await sharp(raw)
    .rotate()
    .resize({ width: photo.width, withoutEnlargement: true })
    .webp({ quality: photo.quality, effort: 5 })
    .toFile(out)
  console.log(`${photo.name}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
}

// The world map is generated separately by scripts/build-map.mjs from Natural Earth data.

// Brand logo downloaded from the internal shipyard platform, plus derived icons.
const logoSrc = join(tmpDir, 'logo-sb.png')
if (!existsSync(logoSrc)) {
  const res = await fetch('https://galangan.alk-tech.my.id/logo-sb.png')
  if (!res.ok) throw new Error(`Logo download failed: ${res.status}`)
  await writeFile(logoSrc, Buffer.from(await res.arrayBuffer()))
}
await sharp(logoSrc).png().toFile(join(root, 'public', 'logo-sb.png'))

const iconTile = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" rx="112" fill="#ffffff"/><image href="data:image/png;base64,${(await readFile(logoSrc)).toString('base64')}" x="68" y="68" width="376" height="376"/></svg>`,
)
for (const [file, size] of [['favicon.png', 64], ['apple-touch-icon.png', 180], ['icon-512.png', 512]]) {
  await sharp(iconTile).resize(size, size).png().toFile(join(root, 'public', file))
}

await rm(tmpDir, { recursive: true, force: true })
console.log('Assets ready.')
