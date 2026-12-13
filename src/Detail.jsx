import React from 'react'
import Service from './Service'
import { Link } from 'react-router-dom'
import { projects, services, pages, email } from './data'
import { CTA, Checks, Screen, ServiceLink } from './shared'
export default function Detail({ path }) {
  const s = services.find((x) => x.path === path),
    p = projects.find((x) => x.path === path),
    item = s || p
  if (s) return <Service s={s} />
  if (p)
    return (
      <section className="wrap detail">
        <div className="crumb">
          <Link to="/">Home</Link> / <Link to="/#portfolio">Portfolio</Link> / {p.title}
        </div>
        <div className="split reverse">
          <div className="visual">
            <Screen p={p} />
          </div>
          <div>
            <small>{p.industry} · Concept design</small>
            <h1>{p.title}</h1>
            <p>{p.intro}</p>
            <CTA />
          </div>
        </div>
        <div className="columns">
          <div>
            <h3>Business challenge</h3>
            <p>{p.pain}</p>
            <h3>Technology stack</h3>
            <p>{p.stack}</p>
          </div>
          <div>
            <h3>Key features</h3>
            <Checks items={p.features} />
          </div>
        </div>
        <p>Illustrative interface with sample data.</p>
        <CTA outline to="/#portfolio">
          More projects
        </CTA>
      </section>
    )
  const title = pages[path]?.title.split(' | ')[0] || '404 · Page not found'
  return (
    <section className="wrap detail">
      <div className="crumb">
        <Link to="/">Home</Link> / {title}
      </div>
      <h1>{title}</h1>
      {path === '/services' ? (
        <div className="directory">
          {services.map((x) => (
            <Link key={x.path} to={x.path}>
              <h3>{x.title} ↗</h3>
              <p>{x.intro}</p>
            </Link>
          ))}
        </div>
      ) : path === '/privacy-policy' ? (
        <>
          <p>
            This website prepares drafts on your device. It does not store submissions or upload resumes.
            The WhatsApp link includes your entered details, which WhatsApp receives when the link opens.
            Email drafts open in your configured email app.
          </p>
          <p>
            Send the draft to share it with SkyVaults. Share your resume link only with the intended
            recipient or attach a PDF in your mail app. Avoid including sensitive records.
          </p>
          <p>
            To ask about retention, access, corrections or deletion, contact{' '}
            <a href={'mailto:' + email}>{email}</a>.
          </p>
        </>
      ) : path === '/terms-of-service' ? (
        <>
          <p>
            This website describes our services. Concept projects illustrate possible features. An
            enquiry does not create a contract or confirm pricing, availability or timelines. Separate
            written agreements define project scope, payment and ownership.
          </p>
          <p>
            Submit only information you are authorised to share. External websites have their own terms.
            Direct questions to <a href={'mailto:' + email}>{email}</a>.
          </p>
        </>
      ) : (
        <CTA to="/">Back home</CTA>
      )}
    </section>
  )
}
