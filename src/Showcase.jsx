import React from 'react'
import {
  Activity,
  Box,
  Check,
  CodeXml,
  GitBranch,
  Layers,
  MapPin,
  Package,
  Workflow,
} from 'lucide-react'

import Architecture from './Architecture'
export { Architecture }

const storyboards = {
  2: ['insight', 'Operations overview', ['Sales', 'Inventory', 'Invoicing'], Activity],
  3: ['flow', 'Order fulfilment', ['Order placed', 'Stock reserved', 'Ready to ship'], Package],
  4: ['review', 'Delivery review', ['Scope agreed', 'Build verified', 'Release ready'], Check],
  5: ['stack', 'Cloud infrastructure', ['Edge', 'Compute', 'Storage'], Layers],
  6: ['code', 'Application architecture', ['Interface', 'Business logic', 'Data layer'], CodeXml],
  7: ['review', 'Field operations', ['Route loaded', 'Visit recorded', 'Updates synced'], MapPin],
  8: ['flow', 'Stock movement', ['Received', 'Reserved', 'Dispatched'], Box],
  9: ['code', 'Team workspace', ['Project brief', 'Working build', 'Peer review'], GitBranch],
  10: ['stack', 'Web platform', ['Experience', 'Services', 'Infrastructure'], Layers],
  11: [
    'flow',
    'Document automation',
    ['Extract fields', 'Check confidence', 'Review exceptions'],
    Workflow,
  ],
  12: ['insight', 'Business reporting', ['Activity', 'Performance', 'Exceptions'], Activity],
}

export function Storyboard({ id, title, steps }) {
  const [layout, defaultTitle, defaultSteps, Icon] = storyboards[id] || storyboards[6]
  const heading = title ?? defaultTitle
  const cards = steps ?? defaultSteps
  return (
    <div
      className={'storyboard storyboard--' + layout}
      role="img"
      aria-label={heading + ': ' + cards.join(', ')}
    >
      <div className="story-content">
        <div className="story-title">
          <Icon />
          {heading}
          {title && <em>Concept</em>}
        </div>
        <div className="story-steps">
          {cards.map((step, index) => (
            <div className="story-card" key={step} style={{ '--index': index }}>
              <span className="story-index">{layout === 'review' ? <Check /> : '0' + (index + 1)}</span>
              <b>{step}</b>
              <Detail layout={layout} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Detail({ layout, index }) {
  const paths = [
    'M3 33L18 19L34 24L52 9L68 15L88 4',
    'M3 24L19 11L35 28L53 19L72 26L88 13',
    'M3 34L21 27L37 30L51 17L66 20L88 9',
  ]
  return (
    <svg
      className="story-detail"
      viewBox="0 0 92 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      {layout === 'insight' ? (
        <>
          <path d={paths[index] + 'V39H3Z'} fill="currentColor" opacity=".1" stroke="none" />
          <path d={paths[index]} />
          <circle cx="88" cy={[4, 13, 9][index]} r="3" fill="currentColor" stroke="none" />
        </>
      ) : layout === 'flow' ? (
        <>
          <path d="M10 20h72" opacity=".35" />
          {[10, 46, 82].map((x, n) => (
            <circle key={x} cx={x} cy="20" r="6" fill={n <= index ? 'currentColor' : 'white'} />
          ))}
        </>
      ) : layout === 'stack' ? (
        <>
          {[0, 1, 2].map((n) => (
            <path
              key={n}
              d={'M10 ' + (23 - n * 7) + 'l36-12 36 12-36 12z'}
              fill={n === 2 - index ? 'currentColor' : '#f6faff'}
            />
          ))}
        </>
      ) : layout === 'code' ? (
        <>
          <path d="M6 11h19m7 0h24M24 20h16m7 0h33M6 29h9m8 0h32" strokeWidth="4" />
          <circle cx="77" cy="11" r="3" fill="#ff6b00" stroke="none" />
        </>
      ) : (
        <>
          {[11, 19, 14, 27, 20, 32, 24].map((h, n) => (
            <rect
              key={n}
              x={6 + n * 12}
              y={36 - h}
              height={h}
              width="7"
              rx="3"
              fill="currentColor"
              opacity={n <= index * 2 + 2 ? 1 : 0.25}
              stroke="none"
            />
          ))}
        </>
      )}
    </svg>
  )
}
