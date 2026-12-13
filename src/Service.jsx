import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Monitor, Smartphone, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { services, projects } from './data'
import { CTA, ServiceLink, Screen } from './shared'
import { Storyboard } from './Showcase'

// Storyboard, visual family, example workflow, three sample interactions
const examples = [
  [10, 'web', 'Product catalogue', ['Find a product', 'Compare options', 'Request a quote']],
  [7, 'mobile', 'Field visit', ['Open route', 'Record visit', 'Sync updates']],
  [8, 'mobile', 'Stock check', ['Scan barcode', 'Check quantity', 'Confirm location']],
  [4, 'steps', 'Purchase request', ['Submit request', 'Check budget', 'Approve order']],
  [6, 'steps', 'Subscription sign-up', ['Create account', 'Verify access', 'Start trial']],
  [8, 'steps', 'Order fulfilment', ['Reserve stock', 'Generate invoice', 'Dispatch order']],
  [12, 'inbox', 'Service request', ['Read request', 'Find policy', 'Review draft']],
  [11, 'inbox', 'Document review', ['Extract fields', 'Check confidence', 'Review exceptions']],
  [2, 'chart', 'Demand forecast', ['Select history', 'Fit forecast', 'Check error']],
  [12, 'chart', 'Branch comparison', ['Select region', 'Compare sales', 'Inspect margins']],
  [5, 'layers', 'Cloud migration', ['Stage workload', 'Switch traffic', 'Verify recovery']],
  [10, 'layers', 'Website release', ['Prepare host', 'Connect domain', 'Verify TLS']],
  [6, 'layers', 'Issue resolution', ['Reproduce issue', 'Test patch', 'Deploy fix']],
]
function Example({ s }) {
  const [step, set] = useState(0),
    [mobile, toggle] = useState(false)
  const [, type, title, labels] = examples[s.id]
  return (
    <div className={'example ' + type}>
      <div className="exampleBar">
        <b>{title}</b>
        {type === 'web' && (
          <div>
            {[Monitor, Smartphone].map((Icon, i) => (
              <button
                key={i}
                aria-label={i ? 'Mobile preview' : 'Desktop preview'}
                aria-pressed={mobile === !!i}
                onClick={() => toggle(!!i)}
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="canvas">
        {type === 'web' ? (
          <div className={'sampleSite ' + (mobile ? 'narrow' : '')}>
            <div>
              FORMA <span>Studio　 /　 Objects</span>
            </div>
            <div className="sampleBody">
              <div>
                <b>{['The chair collection', 'Oak or walnut?', 'Plan your space'][step]}</b>
                <span>{['Browse seating', 'Compare finishes', 'Get a quote'][step]} →</span>
              </div>
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&fm=webp&q=82"
                alt="Chair in a sample furniture catalogue"
                onError={(e) => (e.target.hidden = true)}
              />
            </div>
          </div>
        ) : type === 'chart' ? (
          <div className="plot">
            {[36, 62, 48, 78, 57, 95, 71, 84, 62, 93].map((v, n) => (
              <i key={n} style={{ height: v - ((n * step * 7 + s.id) % 29) + '%' }} />
            ))}
          </div>
        ) : (
          <div className="sampleRows">
            {labels.map((t, n) => (
              <div className={n <= step ? 'ready' : ''} key={t}>
                <CheckCircle2 size={18} />
                {t}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="stepper">
        {labels.map((t, i) => (
          <button key={t} aria-pressed={step === i} onClick={() => set(i)}>
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}
export default function Service({ s }) {
  const [scene, type, title, steps] = examples[s.id]
  const p = projects[s.project],
    to = '/?service=' + s.slug + '#contact'
  const [selected, select] = useState(0)
  const chips = s.stack.split(', ')
  return (
    <div
      className={'wrap servicePage family-' + type}
      style={{ '--tint': ['#eaf2fc', '#ffefe1', '#eaf3ef', '#f1eefb'][s.id % 4] }}
    >
      <div className="crumb">
        <Link to="/">Home</Link> / <Link to="/services">Services</Link> / {s.title}
      </div>
      <section className={'studio ' + ([2, 3, 6, 9, 11].includes(s.id) ? 'flip' : '')}>
        <div>
          <small>
            {
              ['Digital products', 'Software engineering', 'Data & intelligence', 'Cloud & operations'][
                s.id < 3 ? 0 : s.id < 6 ? 1 : s.id < 10 ? 2 : 3
              ]
            }
          </small>
          <h1>{s.title}</h1>
          <p>{s.intro}</p>
          <CTA to={to} />
          <ul className="chips">
            {chips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="studioArt">
          <div className="visual">
            <Storyboard id={scene} title={title} steps={steps} />
          </div>
        </div>
      </section>
      <section className="workbench">
        <div>
          <small>Interactive concept</small>
          <h2>{title}</h2>
          <p>{s.pain}</p>
          <p>{s.method}</p>
          <strong>
            {type === 'web'
              ? 'Switch screen sizes or try each step.'
              : 'Select a stage to preview the workflow.'}
          </strong>
        </div>
        <Example s={s} />
      </section>
      <section className="offer">
        <small>Capabilities</small>
        <h2>What we build</h2>
        <div className="offerGrid">
          <div>
            {s.features.map((f, i) => (
              <button key={f} aria-pressed={selected === i} onClick={() => select(i)}>
                <span>0{i + 1}</span>
                {f}
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
          <motion.article
            key={selected}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            aria-live="polite"
          >
            <h3>{s.features[selected]}</h3>
            <p>{descriptions[s.id][selected]}</p>
          </motion.article>
        </div>
      </section>
      <section className="caseFaq">
        <Link to={p.path}>
          <Screen p={p} />
          <small>Related concept</small>
          <h3>{p.title} ↗</h3>
        </Link>
        <div>
          <h2>Project questions</h2>
          {[
            [s.q, s.a],
            ['What should I share for an estimate?', briefs[s.id]],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <h3>Related services</h3>
          {s.related.map((id) => (
            <ServiceLink key={id} s={services[id]} />
          ))}
          <CTA to={to}>Discuss this service</CTA>
        </div>
      </section>
    </div>
  )
}
const descriptions = [
  [
    'Organise products around the questions buyers ask, then map each page to a next step.',
    'Keep product filters and baskets usable from the smallest screen to a wide desktop.',
    'Match page titles to search intent and send qualified enquiries to your sales team.',
  ],
  [
    'Share one product design across platforms while respecting native navigation.',
    'Keep work available offline and reconcile changes when connectivity returns.',
    'Route notifications to the right screen and prepare store review materials.',
  ],
  [
    'Design large touch targets for staff working on shared devices.',
    'Validate each scan before changing a stock record.',
    'Roll updates out to a pilot group before the whole fleet.',
  ],
  [
    'Document exceptions alongside the standard approval path.',
    'Give each role the decisions and context it needs.',
    'Record who changed a request and when it reached the legacy system.',
  ],
  [
    'Reuse accessible components across account, billing and admin screens.',
    'Version endpoints so existing integrations can keep working during releases.',
    'Test migration scripts against representative records before deployment.',
  ],
  [
    'Keep contact history and approved quotes together.',
    'Reserve stock against orders and flag shortages before dispatch.',
    'Reconcile each billing line against the originating order.',
  ],
  [
    'Return source passages with each suggested answer.',
    'Limit each action to the permissions granted by the workflow owner.',
    'Hold sensitive changes for approval and log the outcome.',
  ],
  [
    'Capture structured details from incoming forms.',
    'Route requests to the right team based on their content.',
    'Flag ambiguous records before they reach operational systems.',
  ],
  [
    'Check missing periods, outliers and duplicates before forecasting.',
    'Model seasonal patterns at the purchasing interval your team uses.',
    'Compare forecasts with actual orders as demand shifts.',
  ],
  [
    'Bring files and databases into a scheduled refresh.',
    'Agree how each measure handles refunds and adjustments.',
    'Trace a regional change to the orders behind it.',
  ],
  [
    'Estimate capacity from current usage and peak load.',
    'Move dependencies in a tested sequence with rollback checkpoints.',
    'Simulate an outage and measure the restore process.',
  ],
  [
    'Track certificate renewals and coordinate DNS changes.',
    'Cache repeat requests and automate deployments.',
    'Verify recovery using a separate environment.',
  ],
  [
    'Prioritise incidents by impact on critical customer journeys.',
    'Check compatibility before rolling out updates.',
    'Compare performance across releases and record known issues.',
  ],
]
const briefs = [
  'Share your current URL, a sample product list, target audiences and any payment or CRM requirements.',
  'List supported devices, offline tasks and any existing APIs.',
  'Include scanner models, Android versions and device management requirements.',
  'Sketch one workflow, including approvers and common exceptions.',
  'Share user roles, subscription rules and integration requirements.',
  'List departments, record volumes and existing billing tools.',
  'Identify the task, allowed data sources and approval rules.',
  'Describe the classification categories and provide anonymised examples.',
  'Describe the decision, forecast horizon and historical coverage.',
  'List reports, refresh frequency and the source systems behind them.',
  'Share workload types, traffic patterns and recovery objectives.',
  'Include expected traffic, storage and current hosting arrangements.',
  'Describe your stack, release cycle and highest-priority issues.',
]
