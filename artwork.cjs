// Render a continuous trefoil from machined fins. Only the WebP ships to browsers.
// Optional artwork rebuild: node artwork.cjs (requires sharp).
const sharp = require('sharp')
const { cos, sin, PI, hypot, round } = Math
const unit = (v) => v.map((x) => x / hypot(...v))
const minus = (a, b) => a.map((v, i) => v - b[i])
const cross = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x]
const point = (t) => [2 * sin(t) + 4 * sin(2 * t), 2 * cos(t) - 4 * cos(2 * t), -2.55 * sin(3 * t)]
const project = ([x, y, z]) => [450 + x * 56 + y * 16, 376 + y * 49 - x * 14 - z * 6]
const color = (a, b, f) => 'rgb(' + a.map((v, i) => round(v + (b[i] - v) * f)).join(',') + ')'
const parts = []
const count = 248
for (let i = 0; i < count; i++) {
  const t = (i * 2 * PI) / count
  const center = point(t)
  const tangent = unit(minus(point(t + 0.001), point(t - 0.001)))
  const u = unit(cross(tangent, [0, 0, 1]))
  const v = cross(u, tangent)
  const twist = t * 1.5 + 0.55
  const copper = (i >= 16 && i < 59) || (i >= 161 && i < 174)
  const normal = unit(tangent)
  const brightness = 0.16 + 0.75 * Math.abs(0.3 * normal[0] - 0.78 * normal[1] + 0.49 * normal[2])
  const dark = copper ? [143, 47, 1] : [7, 21, 39],
    bright = copper ? [255, 121, 15] : [51, 84, 125]
  const face = color(dark, bright, brightness)
  const high = color(bright, copper ? [255, 234, 187] : [219, 235, 250], brightness * 0.84)
  function vertex(x, y) {
    const a = x * cos(twist) - y * sin(twist),
      b = x * sin(twist) + y * cos(twist)
    return project(center.map((c, j) => c + u[j] * a + v[j] * b))
      .map((n) => n.toFixed(2))
      .join(' ')
  }
  const w = 1.32,
    h = 0.96,
    r = 0.23
  const d =
    'M' +
    vertex(-w + r, -h) +
    ' L' +
    vertex(w - r, -h) +
    ' Q' +
    vertex(w, -h) +
    ' ' +
    vertex(w, -h + r) +
    ' L' +
    vertex(w, h - r) +
    ' Q' +
    vertex(w, h) +
    ' ' +
    vertex(w - r, h) +
    ' L' +
    vertex(-w + r, h) +
    ' Q' +
    vertex(-w, h) +
    ' ' +
    vertex(-w, h - r) +
    ' L' +
    vertex(-w, -h + r) +
    ' Q' +
    vertex(-w, -h) +
    ' ' +
    vertex(-w + r, -h) +
    'Z'
  parts.push({
    z: center[2],
    svg: `<path d="${d}" fill="${face}" stroke="${high}" stroke-width="2.8"/><path d="${d}" fill="url(#g)" stroke="url(#edge)" stroke-width="2.8"/>`,
  })
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1750" height="1575" viewBox="-50 -100 1000 900">
<defs>
<linearGradient id="g" x2=".4" y2="1"><stop stop-color="white" stop-opacity=".26"/><stop offset=".37" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#000616" stop-opacity=".62"/></linearGradient>
<linearGradient id="edge" x2=".25" y2="1"><stop stop-color="white" stop-opacity=".52"/><stop offset=".22" stop-color="white" stop-opacity="0"/><stop offset=".88" stop-color="#071122" stop-opacity=".65"/><stop offset="1" stop-color="#071122" stop-opacity=".36"/></linearGradient>
</defs>${parts
  .sort((a, b) => a.z - b.z)
  .map((p) => p.svg)
  .join('')}</svg>`
sharp(Buffer.from(svg))
  .trim({ threshold: 2 })
  .webp({ quality: 91, alphaQuality: 100 })
  .toFile('src/continuum.webp')
  .then(console.log)
