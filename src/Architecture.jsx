import React, { useId } from 'react'

// Shallow isometric plates. Each level has its own exposed working surface.
const rim =
  'M-153 -7 L-13 -65 Q0 -70 13 -65 L153 -7 Q168 0 153 7 L13 65 Q0 70 -13 65 L-153 7 Q-168 0 -153 -7Z'
const levels = [
  ['Data', '#bcd8f5', '#5481af', '#2c5986'],
  ['Services', '#ffe1bc', '#f68b3c', '#a34913'],
  ['Experience', '#e9f4ff', '#83abce', '#205b87'],
]
function Surface({ index }) {
  if (index === 0)
    return (
      <g>
        {[-66, 0, 66].map((x) => (
          <g key={x} transform={'translate(' + x + ' ' + (x ? 12 : 36) + ')'}>
            {[0, -8, -16].map((y) => (
              <g key={y} transform={'translate(0 ' + y + ')'}>
                <path d="M-22 -6v7a22 7 0 0 0 44 0v-7" fill="currentColor" />
                <ellipse cy="-6" rx="22" ry="7" fill="#edf7ff" />
                <circle cx="11" cy="1" r="1.6" fill="white" stroke="none" />
              </g>
            ))}
          </g>
        ))}
        <path d="M-115 8l64 28h16m70 0h16l64-28" strokeDasharray="3 4" />
      </g>
    )
  if (index === 1)
    return (
      <g>
        <path d="M-115 5h30l60 25h50L85 5h30M0 16v34M-91 22l55 23m127-23L36 45" />
        {[-84, -43, 0, 43, 84].map((x) => (
          <g key={x} transform={'translate(' + x + ' ' + (36 - Math.abs(x) * 0.36) + ')'}>
            <path d="M-18 0l18-8 18 8v7l-18 8-18-8z" fill="#f5a65c" />
            <path d="M-18 0l18-8 18 8-18 8z" fill="#fff7eb" />
            <circle r="2" fill="currentColor" />
          </g>
        ))}
      </g>
    )
  return (
    <g transform="matrix(.83 .35 -.83 .35 0 0)">
      <rect x="-73" y="-57" width="146" height="114" rx="9" fill="white" />
      <path d="M-73 -35H73M-42 -35V57M-63 -18h11M-63 -5h11M-63 8h11" />
      {[-61, -52, -43].map((x) => (
        <circle key={x} cx={x} cy="-46" r="2" fill="#ff8531" stroke="none" />
      ))}
      <path d="M-30 17V-19H58V17Z" fill="#eaf3ff" stroke="none" />
      <path d="M-26 10l20-16 17 9 14-15 13 8 15-12" stroke="#ec6a0d" strokeWidth="4" />
      <path d="M-28 30h44m-44 11h26m34-11h26M32 41h19" />
    </g>
  )
}
export default function Architecture({ compact = false }) {
  const id = useId().replace(/[^a-z0-9]/gi, '')
  return (
    <div
      className={compact ? 'miniature' : 'architecture visual'}
      role={compact ? undefined : 'img'}
      aria-hidden={compact || undefined}
      aria-label={
        compact ? undefined : 'Software architecture with a dashboard, connected services and databases'
      }
    >
      <svg viewBox={compact ? '38 0 344 406' : '0 0 566 406'} fill="none" aria-hidden="true">
        <defs>
          {levels.map(([label, light, edge], i) => (
            <linearGradient key={label} id={id + i} x2=".25" y2="1">
              <stop stopColor="white" />
              <stop offset=".88" stopColor={light} />
              <stop offset="1" stopColor={edge} stopOpacity=".52" />
            </linearGradient>
          ))}
          <radialGradient id={id + 'shade'}>
            <stop stopColor="#294e75" stopOpacity=".19" />
            <stop offset="1" stopColor="#294e75" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="210" cy="367" rx="198" ry="35" fill={'url(#' + id + 'shade)'} />
        {levels.map(([label, light, edge, ink], i) => (
          <g key={label} transform={'translate(210 ' + (307 - i * 112) + ')'}>
            <g className="architecture-slab" style={{ '--index': i }}>
              {[14, 8, 0].map((y) => (
                <path
                  key={y}
                  d={rim}
                  transform={'translate(0 ' + y + ')'}
                  fill={y === 0 ? 'url(#' + id + i + ')' : y === 8 ? light : edge}
                  stroke={edge}
                  strokeWidth="1.6"
                />
              ))}
              <g
                color={ink}
                stroke="currentColor"
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="1.7"
              >
                <Surface index={i} />
              </g>
              {i < 2 &&
                [-120, 120].map((x) => (
                  <g key={x}>
                    <path d={'M' + x + ' -3v-100'} stroke={edge} strokeDasharray="4 5" strokeWidth="2" />
                    <circle cx={x} cy="-3" r="4" fill={ink} />
                  </g>
                ))}
              {!compact && (
                <g>
                  <path d="M166 0h32l18-17h114" stroke={edge} strokeWidth="1.5" />
                  <circle cx="166" r="4" fill={ink} />
                  <text x="219" y="-29" fill="#183450" fontSize="19" fontWeight="600">
                    {label}
                  </text>
                </g>
              )}
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}
