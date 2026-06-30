// Generates PWA PNG icons (pure JS, no native deps) using pngjs.
// Minimalist "Saku" wallet/coin mark on a deep-navy rounded tile.
import { PNG } from 'pngjs'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PUBLIC = resolve(__dirname, '..', 'public')
mkdirSync(PUBLIC, { recursive: true })

const BG = [11, 15, 26] // #0B0F1A
const MINT = [52, 211, 153] // #34D399
const CYAN = [34, 211, 238] // #22D3EE

function lerp(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ]
}

// Signed-distance helpers
function roundedRectSDF(x, y, cx, cy, hw, hh, r) {
  const dx = Math.abs(x - cx) - (hw - r)
  const dy = Math.abs(y - cy) - (hh - r)
  const ax = Math.max(dx, 0)
  const ay = Math.max(dy, 0)
  return Math.min(Math.max(dx, dy), 0) + Math.sqrt(ax * ax + ay * ay) - r
}

function makeIcon(size, maskable = false) {
  const png = new PNG({ width: size, height: size })
  const s = size
  const pad = maskable ? s * 0.16 : 0 // safe area for maskable
  const tile = s - pad * 2
  const cx = s / 2
  const cy = s / 2

  // wallet geometry (relative to tile)
  const wHalfW = tile * 0.34
  const wHalfH = tile * 0.26
  const wR = tile * 0.09
  const stroke = Math.max(2, tile * 0.045)
  const flapY = cy - wHalfH + tile * 0.16
  const coinR = tile * 0.06
  const coinX = cx + wHalfW - tile * 0.16
  const coinY = cy + tile * 0.06

  for (let y = 0; y < s; y++) {
    for (let x = 0; x < s; x++) {
      const idx = (s * y + x) << 2
      let color = BG
      let alpha = 255

      if (maskable) {
        // full-bleed navy background for maskable
        color = BG
      } else {
        // rounded navy tile, transparent corners
        const tileSdf = roundedRectSDF(x, y, cx, cy, s / 2, s / 2, s * 0.22)
        if (tileSdf > 0) {
          alpha = 0
        }
        color = BG
      }

      // wallet body outline (ring)
      const bodySdf = roundedRectSDF(x, y, cx, cy, wHalfW, wHalfH, wR)
      if (Math.abs(bodySdf) <= stroke / 2) {
        color = lerp(MINT, CYAN, (x - (cx - wHalfW)) / (2 * wHalfW))
        alpha = 255
      }
      // top divider line
      if (Math.abs(y - flapY) <= stroke / 2 && Math.abs(x - cx) <= wHalfW - wR * 0.4 && bodySdf < 0) {
        color = lerp(MINT, CYAN, (x - (cx - wHalfW)) / (2 * wHalfW))
        alpha = 255
      }
      // coin dot
      const cd = Math.sqrt((x - coinX) ** 2 + (y - coinY) ** 2)
      if (cd <= coinR) {
        color = MINT
        alpha = 255
      }

      png.data[idx] = color[0]
      png.data[idx + 1] = color[1]
      png.data[idx + 2] = color[2]
      png.data[idx + 3] = alpha
    }
  }
  return PNG.sync.write(png)
}

const outputs = [
  ['pwa-192x192.png', 192, false],
  ['pwa-512x512.png', 512, false],
  ['pwa-maskable-512x512.png', 512, true],
  ['apple-touch-icon.png', 180, true],
]

for (const [name, size, maskable] of outputs) {
  writeFileSync(resolve(PUBLIC, name), makeIcon(size, maskable))
  console.log('icon ->', name)
}
console.log('Done generating icons.')
