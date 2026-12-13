import React, { useEffect, useState } from 'react'

import { Compass, Route, PanelsTopLeft, CodeXml, ListChecks, Rocket } from 'lucide-react'
import { stages } from './data'

// Animate one level of each composition. Do not fade a parent and its children together.
const entrances = {
  copy: '.hero h1, .hero p, h2, .split > div:not(.visual) > p:first-of-type, .detail > p, .servicePage .workbench > div:first-child > p:first-of-type',
  group: '.bento > a, .projects > a, .directory > a, .roleList > article, .detail .columns > div',
  panel:
    '.filters, .industry > article, .contact form, .caseFaq > a, .offerGrid > article, .workbench .example, .stagePanel',
  sequence: '.handsetStage, .tech > div:first-of-type, .timeline, .architecture, .storyboard',
}

export function PageMotion() {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (reduce || !window.IntersectionObserver) return
    const main = document.getElementById('main')
    const nodes = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        // Stagger only siblings entering on the same row, never a whole mobile column.
        const rows = new Map()
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const node = entry.target
          observer.unobserve(node)
          if (node.matches(':focus-within') || node.closest(':target')) continue
          if (node.dataset.arrival === 'group') {
            const siblings = rows.get(node.parentElement) || new Map()
            const row = Math.round(entry.boundingClientRect.top)
            const order = siblings.get(row) || 0
            node.style.setProperty('--wait', Math.min(order, 2) * 55 + 'ms')
            siblings.set(row, order + 1)
            rows.set(node.parentElement, siblings)
          }
          node.classList.add('entered')
        }
      },
      { rootMargin: '0px 0px -24px 0px' },
    )
    for (const [kind, selector] of Object.entries(entrances)) {
      main.querySelectorAll(selector).forEach((node) => {
        node.dataset.arrival = kind
        nodes.add(node)
        observer.observe(node)
      })
    }
    return () => {
      observer.disconnect()
      for (const node of nodes) {
        node.classList.remove('entered')
        node.style.removeProperty('--wait')
        delete node.dataset.arrival
      }
    }
  }, [reduce])
  return null
}
const icons = [Compass, Route, PanelsTopLeft, CodeXml, ListChecks, Rocket]
const outputs = [
  'Problem statement',
  'Delivery roadmap',
  'Clickable prototype',
  'Working build',
  'Test report',
  'Release & support plan',
]
export function Process() {
  const [i, set] = useState(0),
    Icon = icons[i]
  return (
    <div className="flow">
      <div className="timeline" style={{ '--progress': i * 20 + '%' }}>
        {stages.map(([title], n) => (
          <button
            key={title}
            aria-pressed={i === n}
            style={{ '--index': n }}
            className={i >= n ? 'done' : ''}
            onClick={() => set(n)}
          >
            <span>0{n + 1}</span>
            {title}
          </button>
        ))}
      </div>
      <div className="stagePanel">
        <div className="layerStack" aria-hidden="true">
          {[2, 1, 0].map((n) => (
            <div key={n} style={{ '--level': n, '--angle': i * 10 - 36 + 'deg' }}>
              {!n ? (
                <Icon size={52} strokeWidth={1.5} />
              ) : (
                <svg
                  width="96"
                  height="96"
                  viewBox="0 0 100 100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path
                    d={
                      n === 1
                        ? 'M10 59h17l16 16h27l16-16h8M28 75l10 10h25l10-10'
                        : 'M8 61h19l21 21h23l18-18M12 74h12l15 15h19'
                    }
                  />
                  {[18, 50, 82].map((x) => (
                    <circle key={x} cx={x} cy={x === 50 ? 82 : 64} r="4" fill="white" />
                  ))}
                </svg>
              )}
            </div>
          ))}
        </div>
        <div aria-live="polite" key={i}>
          <small>Stage 0{i + 1} / 06</small>
          <h3>{stages[i][0]}</h3>
          <p>{stages[i][1]}</p>
          <b>Deliverable · {outputs[i]}</b>
        </div>
        <button className="next" onClick={() => set((i + 1) % 6)}>
          {i === 5 ? 'Start over' : 'Next stage'} →
        </button>
      </div>
    </div>
  )
}
export function Technology() {
  const [active, set] = useState(null)
  const items = [
    ['React', 'Interactive web interfaces'],
    ['Node.js', 'APIs and event-driven services'],
    ['Python', 'Automation, analytics and machine learning'],
    ['Java', 'Enterprise applications'],
    ['Flutter', 'Android and iOS apps'],
    ['AWS', 'Hosting and cloud infrastructure'],
    ['MySQL', 'Transactional data'],
    ['PostgreSQL', 'Complex queries and reporting'],
    ['MongoDB', 'Document-based applications'],
    ['Power BI', 'Reporting and dashboards'],
  ]
  return (
    <div className="tech wrap">
      <h2>Powered by Modern Technologies</h2>
      <div>
        {items.map(([name], i) => (
          <button
            key={name}
            style={{ '--index': i }}
            aria-pressed={active === i}
            onClick={() => set(i === active ? null : i)}
          >
            <i className="techMark" data-brand={name} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
      {active !== null && (
        <p aria-live="polite">
          {items[active][0]} &mdash; {items[active][1]}
        </p>
      )}
    </div>
  )
}
