// Builds the illustrative Indonesia-focused map from Natural Earth 1:50m country data (public domain).
// Region bounds match the node coordinates in src/data/content.ts (network.nodes).
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const GEO_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson'

const LON_MIN = 94
const LON_MAX = 142
const LAT_MAX = 11
const LAT_MIN = -12.5

const W = 1000
const H = (W * (LAT_MAX - LAT_MIN)) / (LON_MAX - LON_MIN)

const project = ([lon, lat]) => [
  ((lon - LON_MIN) * W) / (LON_MAX - LON_MIN),
  ((LAT_MAX - lat) * H) / (LAT_MAX - LAT_MIN),
]

const inRegion = ([lon, lat]) => lon >= LON_MIN - 2 && lon <= LON_MAX + 2 && lat >= LAT_MIN - 2 && lat <= LAT_MAX + 2

function ringToPath(ring) {
  if (!ring.some(inRegion)) return ''
  let d = ''
  ring.forEach((point, index) => {
    const [x, y] = project(point)
    d += `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  })
  return `${d}Z`
}

const res = await fetch(GEO_URL, { headers: { 'User-Agent': 'compro-sb-build/1.0' } })
if (!res.ok) throw new Error(`Natural Earth download failed: ${res.status}`)
const geo = await res.json()

let neighbors = ''
let indonesia = ''

for (const feature of geo.features) {
  const isIndonesia = feature.properties.ADM0_A3 === 'IDN'
  const polygons =
    feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates
  let d = ''
  for (const polygon of polygons) {
    for (const ring of polygon) {
      d += ringToPath(ring)
    }
  }
  if (!d) continue
  if (isIndonesia) indonesia += d
  else neighbors += d
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H.toFixed(1)}" viewBox="0 0 ${W} ${H.toFixed(1)}">
  <path d="${neighbors}" fill="#d9e2ea" fill-rule="evenodd" stroke="#ffffff" stroke-width="0.7" stroke-linejoin="round"/>
  <path d="${indonesia}" fill="#b8c8d7" fill-rule="evenodd" stroke="#ffffff" stroke-width="0.9" stroke-linejoin="round"/>
</svg>`

const dir = join(process.cwd(), 'public', 'images')
await mkdir(dir, { recursive: true })
const info = await sharp(Buffer.from(svg), { density: 144 })
  .resize({ width: 1800 })
  .webp({ quality: 80, effort: 6 })
  .toFile(join(dir, 'indonesia-map.webp'))

console.log(`indonesia-map.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`)
