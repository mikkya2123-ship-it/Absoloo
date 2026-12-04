/** Builds the Windows icon from the Absoloo mark. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { decodePng, encodePng } from './lib/png-codec.mjs'

const ENTRIES = [16, 24, 32, 48, 64, 128, 256]

/** Box downsample RGBA with alpha-weighted color. */
function downsample(size, pixels, target) {
  const out = Buffer.alloc(target * target * 4)
  for (let y = 0; y < target; y += 1) {
    for (let x = 0; x < target; x += 1) {
      let r = 0
      let g = 0
      let b = 0
      let a = 0
      const left = Math.floor(x * size / target)
      const right = Math.floor((x + 1) * size / target)
      const top = Math.floor(y * size / target)
      const bottom = Math.floor((y + 1) * size / target)
      for (let sy = top; sy < bottom; sy += 1) {
        for (let sx = left; sx < right; sx += 1) {
          const at = (sy * size + sx) * 4
          const alpha = pixels[at + 3]
          r += pixels[at] * alpha
          g += pixels[at + 1] * alpha
          b += pixels[at + 2] * alpha
          a += alpha
        }
      }
      const count = (right - left) * (bottom - top)
      const at = (y * target + x) * 4
      if (a === 0) {
        out[at + 3] = 0
      } else {
        out[at] = Math.round(r / a)
        out[at + 1] = Math.round(g / a)
        out[at + 2] = Math.round(b / a)
        out[at + 3] = Math.round(a / count)
      }
    }
  }
  return out
}

/* -------------------------------- the ICO --------------------------------- */

const { width, height, pixels } = decodePng(
  readFileSync(new URL('../src/renderer/src/assets/app-logo-dark.png', import.meta.url))
)
if (width !== height || width < 256) throw new Error('Expected a square logo of at least 256 px')
mkdirSync('build', { recursive: true })
const images = ENTRIES.map((size) => ({ size, png: encodePng(size, size, downsample(width, pixels, size)) }))
writeFileSync('build/icon-256.png', images[images.length - 1].png)

let offset = 6 + 16 * images.length
const header = Buffer.alloc(6 + 16 * images.length)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(images.length, 4)
images.forEach((image, index) => {
  const entry = 6 + index * 16
  header.writeUInt8(image.size === 256 ? 0 : image.size, entry)
  header.writeUInt8(image.size === 256 ? 0 : image.size, entry + 1)
  header.writeUInt16LE(1, entry + 4)
  header.writeUInt16LE(32, entry + 6)
  header.writeUInt32LE(image.png.length, entry + 8)
  header.writeUInt32LE(offset, entry + 12)
  offset += image.png.length
})
writeFileSync('build/icon.ico', Buffer.concat([header, ...images.map((image) => image.png)]))
console.log(`build/icon.ico written (${images.length} sizes, from ${width}px source)`)
