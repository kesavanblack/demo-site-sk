import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BarChart3, Check, Layers, Menu, X, ChevronDown } from 'lucide-react'
import { services, company, phone, email, industries } from './data'

export const CTA = ({ to = '/#contact', children = 'Discuss Your Project', outline = false }) => (
  <Link className={'btn ' + (outline ? 'outline' : '')} to={to}>
    {children}
    <ArrowRight size={18} />
  </Link>
)
export const ServiceLink = ({ s }) => (
  <Link className="more" to={s.path}>
    {s.title} <ArrowUpRight size={18} />
  </Link>
)
export const Checks = ({ items }) => (
  <ul className="checks">
    {items.map((x) => (
      <li key={x}>
        <Check size={17} />
        {x}
      </li>
    ))}
  </ul>
)
const logo = (
  <Link to="/" className="logo">
    <img src={import.meta.env.BASE_URL + 'logo.svg'} alt={company} />
  </Link>
)
export function Header() {
  const [mobile, toggle] = useState(false),
    [menu, set] = useState('')
  const close = () => {
    set('')
    toggle(false)
  }
  React.useEffect(() => {
    if (!mobile && !menu) return
    const outside = (e) => {
      if (!e.target.closest('header')) close()
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [mobile, menu])
  const drop = (name, children) => (
    <div className={'dropdown ' + name}>
      <button aria-expanded={menu === name} onClick={() => set(menu === name ? '' : name)}>
        {name}
        <ChevronDown size={15} />
      </button>
      {menu === name && <div className="panel">{children}</div>}
    </div>
  )
  return (
    <header
      onKeyDown={(e) => e.key === 'Escape' && close()}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && close()}
      onClick={(e) => e.target.closest('a') && close()}
    >
      <div className="wrap bar">
        {logo}
        <nav className={mobile ? 'open' : ''} aria-label="Main">
          <Link to="/">Home</Link>
          <Link to="/#about">About Us</Link>
          {drop(
            'Services',
            <>
              {['Software engineering', 'AI & data', 'Infrastructure'].map((t, i) => (
                <div key={t}>
                  <strong>{t}</strong>
                  {services.slice([0, 6, 10][i], [6, 10, 13][i]).map((s) => (
                    <Link key={s.slug} to={s.path}>
                      {s.title}
                    </Link>
                  ))}
                </div>
              ))}
              <Link className="more" to="/services">
                All services →
              </Link>
            </>,
          )}
          <Link to="/#industries">Industries</Link>
          <Link to="/#portfolio">Portfolio</Link>
          {drop(
            'Careers',
            <>
              <Link to="/careers">Careers & openings</Link>
              <Link to="/careers/internships">Internships</Link>
            </>,
          )}
          <Link to="/#contact">Contact Us</Link>
        </nav>
        <CTA>Let's Talk</CTA>
        <button
          className="hamburger"
          aria-label="Toggle navigation"
          aria-expanded={mobile}
          onClick={() => toggle(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            {logo}
            <p>
              Software engineering and IT services
              <br />
              Coimbatore, Tamil Nadu, India
            </p>
            <a href="tel:+919345134420">{phone}</a>
            <a href={'mailto:' + email}>{email}</a>
            <a href="https://www.skyvaultsitsolutions.com">www.skyvaultsitsolutions.com</a>
          </div>
          <div>
            <strong>Services</strong>
            {[3, 0, 1, 7, 10, 9].map((i) => (
              <Link key={i} to={services[i].path}>
                {services[i].title}
              </Link>
            ))}
            <Link to="/services">All services →</Link>
          </div>
          <div>
            <strong>Industries</strong>
            {industries.map(([t], i) => (
              <Link key={t} to={'/?industry=' + i + '#industries'}>
                {t}
              </Link>
            ))}
          </div>
          <div>
            <strong>Company</strong>
            <Link to="/#about">About us</Link>
            <Link to="/#portfolio">Portfolio</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/careers/internships">Internships</Link>
            <Link to="/#contact">Contact us</Link>
            <a href="https://linkedin.com/company/skyvaults">LinkedIn ↗</a>
            <a href="https://www.instagram.com/skyvaultsitsolutions/">Instagram ↗</a>
          </div>
        </div>
        <div className="legal">
          <span>
            © {new Date().getFullYear()} {company}
          </span>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}
export function Screen({ p }) {
  const rows = [
    ['Assembly', 'Packaging', 'Dispatch'],
    ['In stock', 'Low stock', 'On order'],
    ['Catalogue', 'Basket', 'Checkout'],
    ['New', 'Suggested', 'Reviewed'],
    ['Assigned', 'In transit', 'Delivered'],
    ['North', 'Central', 'South'],
  ][p.id]
  return (
    <div className={'screen theme' + p.id} aria-label={p.title + ' illustrative interface'}>
      <div className="window">
        <div className="toolbar">
          <Layers size={17} />
          {p.title}
          <span>•••</span>
        </div>
        <div className="desk">
          <aside>
            <BarChart3 size={16} />
            <i />
            <i />
            <i />
          </aside>
          <div>
            <b>{p.features[0]}</b>
            <div className={'graph chart' + p.id}>
              {p.id === 0 ? (
                [66, 40, 72].map((v, i) => (
                  <i key={v} style={{ width: v + '%', marginLeft: i * 12 + '%' }} />
                ))
              ) : p.id === 2 ? (
                ['Chair', 'Desk', 'Lamp'].map((t, i) => (
                  <div key={t}>
                    <span>{['◢', '▬', '◒'][i]}</span>
                    {t}
                  </div>
                ))
              ) : p.id === 3 ? (
                <>
                  <b>REVIEW QUEUE</b>
                  <span>Order status request</span>
                  <span>Draft ready for approval</span>
                </>
              ) : p.id === 4 ? (
                <svg width="100%" height="100%" viewBox="0 0 200 60">
                  <path d="M0 16H200M0 45H200M45 0V60M112 0V60M164 0V60" stroke="#c3d7de" />
                  <path d="M16 44H45V16H164V44H186" stroke="#1d5869" fill="none" strokeWidth="4" />
                  <circle cx="186" cy="44" r="6" fill="#ff6b00" />
                </svg>
              ) : (
                [35, 68, 48, 78, 61, 90, 74, 98, 84, 94].map((h, i) => (
                  <i key={i} style={{ height: h - p.id * (i % 3) * 2 + '%' }} />
                ))
              )}
            </div>
            {rows.map((r, i) => (
              <div key={r} className="line">
                {r}
                <i style={{ width: 25 + i * 10 + '%' }} />
                <span>{[24, 16, 38][i] + p.id}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
