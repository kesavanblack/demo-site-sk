import { Storyboard } from './Showcase'
import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ChevronDown, Link2, ArrowRight } from 'lucide-react'
import { email } from './data'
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
  const [message, notify] = useState('')
  function submit(e) {
    e.preventDefault()
    const values = Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, v.trim()]))
    if (
      !values.name ||
      !/^\+?[0-9 ()-]+$/.test(values.phone) ||
      !/^\d{7,15}$/.test(values.phone.replace(/\D/g, '')) ||
      values.note.length < 10
    )
      return notify('Check your name, phone number and skills before continuing.')
    if (values.resume && !/^https:\/\//i.test(values.resume))
      return notify('Use an HTTPS link for your resume.')
    const lines = [
      'Hello SkyVaults,',
      'I am interested in future ' + values.track.toLowerCase() + ' opportunities.',
      'Name: ' + values.name,
      'Email: ' + values.email,
      'Phone: ' + values.phone,
      'Skills and availability: ' + values.note,
      values.resume ? 'Resume: ' + values.resume : 'Please see my attached resume.',
    ]
    notify('Review the email draft, attach your PDF if needed and send it to ' + email + '.')
    window.location.assign(
      'mailto:' +
        email +
        '?subject=' +
        encodeURIComponent(values.track + ' interest - ' + values.name) +
        '&body=' +
        encodeURIComponent(lines.join('\n')),
    )
  }
  return (
    <form method="post" onSubmit={submit}>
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
      <label className="wide">
        <Link2 size={16} /> Resume link (optional)
        <input name="resume" type="url" placeholder="https://" maxLength={450} />
        <p className="hint">
          Share a link accessible to {email}, or attach your PDF in your email app. This site does not
          upload files.
        </p>
      </label>
      <label className="agree">
        <input type="checkbox" required name="consent" value="yes" />{' '}
        <span>
          I agree to SkyVaults contacting me about relevant opportunities.{' '}
          <Link to="/privacy-policy">Privacy policy</Link>
        </span>
      </label>
      <button className="btn">
        Open application email <ArrowRight size={18} />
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
