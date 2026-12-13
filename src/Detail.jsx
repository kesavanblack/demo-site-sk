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
            SkyVaults IT Solutions stores the contact and project details you submit to assess your
            requirements and respond. Please keep passwords and sensitive personal records out of your
            enquiry.
          </p>
          <p>
            Our pages load fonts from Google, photographs from Unsplash and technology icons from
            jsDelivr. These providers receive network request information. Career applications and PDF
            résumés are stored for recruitment and future project enquiries with your consent. Choosing
            WhatsApp opens your entered details in a WhatsApp draft, subject to its privacy practices.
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
