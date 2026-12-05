import * as THREE from 'three'

const MAX_SIZE = 256
const MIN_SIZE = 32

function blur(values, width, height, radius) {
  const output = new Float32Array(values.length)
  const diameter = radius * 2 + 1

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let sum = 0
      for (let dy = -radius; dy <= radius; dy += 1) {
        const sy = Math.min(height - 1, Math.max(0, y + dy))
        for (let dx = -radius; dx <= radius; dx += 1) {
          const sx = Math.min(width - 1, Math.max(0, x + dx))
          sum += values[sy * width + sx]
        }
      }
      output[y * width + x] = sum / diameter / diameter
    }
  }

  return output
}

function smoothstep(edge0, edge1, value) {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function readChannel(data, index) {
  return data[index] / 255
}

export function createPortraitDepthTexture(image) {
  if (!image || !image.width || !image.height) return null

  const scale = MAX_SIZE / Math.max(image.width, image.height)
  const width = Math.max(MIN_SIZE, Math.round(image.width * scale))
  const height = Math.max(MIN_SIZE, Math.round(image.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return null

  context.drawImage(image, 0, 0, width, height)

  let data
  try {
    data = context.getImageData(0, 0, width, height).data
  } catch {
    return null
  }

  let values = new Float32Array(width * height)

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = (y * width + x) * 4
      const r = readChannel(data, index)
      const g = readChannel(data, index + 1)
      const b = readChannel(data, index + 2)

      const max = Math.max(r, g, b)
      const min = Math.min(r, g, b)
      const delta = max - min
      const saturation = max > 0 ? delta / max : 0
      const value = max

      let hue = 0
      if (delta > 0) {
        if (max === r) hue = ((g - b) / delta) % 6
        else if (max === g) hue = (b - r) / delta + 2
        else hue = (r - g) / delta + 4
        hue /= 6
        if (hue < 0) hue += 1
      }

      const background =
        hue > 0.53 && hue < 0.73 && saturation > 0.2 && value > 0.12
      let subject = background ? 0 : 1

      const fx = (x + 0.5) / width
      const fy = (y + 0.5) / height
      const dx = (fx - 0.5) / 0.155
      const dy = (fy - 0.39) / 0.145
      const face = 1 - smoothstep(0.55, 1, Math.sqrt(dx * dx + dy * dy))
      subject = Math.max(subject, face)

      const backgroundDepth = 0.18
      const subjectDepth = 0.68
      const faceDepth = 0.94
      let depth = backgroundDepth + (subjectDepth - backgroundDepth) * subject
      depth += (faceDepth - depth) * face

      values[y * width + x] = depth
    }
  }

  values = blur(values, width, height, 2)
  values = blur(values, width, height, 3)

  const pixels = new Uint8Array(width * height * 4)
  for (let i = 0; i < values.length; i += 1) {
    const depth = Math.round(Math.min(1, Math.max(0, values[i])) * 255)
    pixels[i * 4] = depth
    pixels[i * 4 + 1] = depth
    pixels[i * 4 + 2] = depth
    pixels[i * 4 + 3] = 255
  }

  const texture = new THREE.DataTexture(pixels, width, height, THREE.RGBAFormat)
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.generateMipmaps = false
  texture.needsUpdate = true
  return texture
}
