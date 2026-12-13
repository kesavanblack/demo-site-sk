import { Storyboard } from './Showcase'
import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ChevronDown, Paperclip, ArrowRight } from 'lucide-react'
import { Checks } from './shared'


const tracks = [
  {
    name: 'Internship',
    description:
      'Work on a small web, mobile or data project with a mentor. Break a brief into tasks, test your work and present your decisions.',
    requirements: [
      'Basic coding or data skills in your chosen area',
      'A class project, personal experiment or sample of your work',
      'Your preferred dates and learning goals',
    ],
  },
  {
    name: 'Freelance',
    description:
      'Collaborate on a defined design, development or data assignment. Estimate the work, share progress and hand over tested deliverables.',
    requirements: [
      'Relevant work samples or a portfolio',
      'Experience delivering to a brief and documenting your work',
      'Your specialisation and weekly availability',
    ],
  },
]
function Application({ track }) {
  const [busy, setBusy] = useState(false),
    [message, notify] = useState(''),
    [file, setFile] = useState('')
  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const form = e.currentTarget,
      body = new FormData(form),
      pdf = body.get('resume')
    if (!pdf.size || pdf.size > 5 * 1024 * 1024 || !pdf.name.toLowerCase().endsWith('.pdf'))
      return notify('Choose a PDF résumé up to 5 MB.')
    setBusy(true)
    notify('')
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        body,
        signal: AbortSignal.timeout(45000),
      })
      const result = await res.json()
      if (res.status === 201 && result.id) {
        form.reset()
        setFile('')
        notify('Interest registered. Your reference is ' + result.id + '.')
      } else
        notify(
          res.status === 422 || res.status === 413
            ? 'Check your contact details and attach a valid PDF up to 5 MB.'
            : 'Unable to confirm your application. Please try again.',
        )
    } catch {
      notify('We could not confirm receipt. Check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <form onSubmit={submit}>
      <label>
        Full name
        <input name="name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Email
        <input type="email" name="email" required maxLength={254} autoComplete="email" />
      </label>
      <label>
        Phone
        <input type="tel" name="phone" required maxLength={24} autoComplete="tel" />
      </label>
      <label>
        Area of interest
        <select key={track} defaultValue={track} name="track">
          {tracks.map((t) => (
            <option key={t.name}>{t.name}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        Skills and availability
        <textarea
          required
          name="note"
          minLength={10}
          maxLength={2000}
          rows={4}
          placeholder="Tell us what you build, when you’re available and where we can see your work."
        />
      </label>
      <label className="wide upload">
        <Paperclip size={17} /> Résumé · PDF up to 5 MB
        <input
          type="file"
          name="resume"
          accept=".pdf,application/pdf"
          required
          onChange={(e) => setFile(e.target.files[0]?.name || '')}
        />
        {file && <span>{file}</span>}
      </label>
      <label className="agree">
        <input type="checkbox" required name="consent" value="yes" />{' '}
        <span>
          I agree to SkyVaults storing my details and résumé to contact me about relevant opportunities.{' '}
          <Link to="/privacy-policy">Privacy policy</Link>
        </span>
      </label>
      <button className="btn" disabled={busy}>
        {busy ? 'Uploading…' : 'Submit interest'} <ArrowRight size={18} />
      </button>
      <div role="status">{message}</div>
    </form>
  )
}
export default function Careers({ internships }) {
  const [track, choose] = useState('Internship'),
    [open, setOpen] = useState('Internship')
  const target = useRef(null)
  return (
    <>
      <section className="wrap split reverse jobsHero">
        <div className="visual">
          <Storyboard id={9} />
        </div>
        <div>
          <small>Careers · SkyVaults</small>
          <h1>{internships ? 'Internship Opportunities' : 'Build Your Future with SkyVaults'}</h1>
          <p>
            {internships
              ? 'Practise software delivery through a guided project, from your first brief to a working demonstration.'
              : 'Join a project as an independent specialist or develop your skills through a mentored internship.'}
          </p>
          <a className="btn" href="#opportunities">
            Explore opportunities <ArrowDown size={18} />
          </a>
        </div>
      </section>
      <section className="soft" id="opportunities">
        <div className="wrap roleList">
          <small>Current job openings</small>
          <h2>No vacancies at the moment</h2>
          <p>
            We welcome expressions of interest for future projects. Registering interest does not
            guarantee an offer.
          </p>
          {tracks
            .filter((t) => !internships || t.name === 'Internship')
            .map((t) => (
              <article key={t.name}>
                <button
                  aria-expanded={open === t.name}
                  onClick={() => setOpen(open === t.name ? '' : t.name)}
                >
                  <span>{t.name} opportunities</span>
                  <ChevronDown />
                </button>
                {open === t.name && (
                  <div className="roleInfo">
                    <div>
                      <p>{t.description}</p>
                      <button
                        className="more"
                        onClick={() => {
                          choose(t.name)
                          target.current.scrollIntoView()
                          target.current.focus({ preventScroll: true })
                        }}
                      >
                        Apply Now <ArrowRight size={18} />
                      </button>
                    </div>
                    <div>
                      <b>What to include</b>
                      <Checks items={t.requirements} />
                    </div>
                  </div>
                )}
              </article>
            ))}
          {internships ? (
            <Link className="more" to="/careers">
              All career opportunities →
            </Link>
          ) : (
            <Link className="more" to="/careers/internships">
              Explore the internship track →
            </Link>
          )}
        </div>
      </section>
      <section className="wrap columns culture">
        <div>
          <small>Why join us?</small>
          <h2>Follow a feature from idea to release</h2>
          <p>
            Learn how design, engineering and data work together. Share your decisions in project reviews
            and see how feedback changes the next version.
          </p>
        </div>
        <div>
          <small>Company culture</small>
          <h2>How we work together</h2>
          <p>
            We value clear handovers, early questions and practical demonstrations. Bring a rough idea to
            a review, explain the trade-offs and agree on what to test next.
          </p>
        </div>
      </section>
      <section className="soft" ref={target} tabIndex={-1} id="apply">
        <div className="wrap contact">
          <div>
            <small>Apply now</small>
            <h2>Introduce yourself</h2>
            <p>
              Tell us what you would like to work on. Please leave identity documents and sensitive
              personal information out of your résumé.
            </p>
          </div>
          <Application track={track} />
        </div>
      </section>
    </>
  )
}
