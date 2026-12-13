import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ServiceArt from './ServiceArt'
import HeroPhones from './HeroPhones'
import { Architecture, Storyboard } from './Showcase'
import {
  ArrowUpRight,
  Boxes,
  Globe,
  Smartphone,
  BrainCircuit,
  Cloud,
  ChartColumn,
  ArrowRight,
} from 'lucide-react'
import { industries, projects, services } from './data'
import { CTA, Checks, Screen, ServiceLink } from './shared'
import { Process, Technology } from './Motion'
import Contact from './Contact'
function Industries() {
  const { search } = useLocation(),
    index = Number(new URLSearchParams(search).get('industry'))
  const [i, set] = useState(industries[index] ? index : 0),
    [name, desc, id] = industries[i]
  return (
    <div className="industry">
      <div>
        {industries.map(([t], n) => (
          <button key={t} aria-pressed={n === i} onClick={() => set(n)}>
            {t}
            <ArrowRight size={18} />
          </button>
        ))}
      </div>
      <article aria-live="polite">
        <Screen p={projects[[0, 3, 2, 4, 0, 3, 5, 2][i]]} />
        <h3>{name}</h3>
        <p>{desc}</p>
        <ServiceLink s={services[id]} />
      </article>
    </div>
  )
}
function Portfolio() {
  const [filter, set] = useState('All')
  return (
    <>
      <div className="filters">
        {['All', ...new Set(projects.map((p) => p.group))].map((t) => (
          <button key={t} aria-pressed={filter === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="projects">
        {projects
          .filter((p) => filter === 'All' || p.group === filter)
          .map((p) => (
            <Link key={p.slug} to={p.path}>
              <Screen p={p} />
              <small>Concept · {p.industry}</small>
              <h3>{p.title}</h3>
              <span className="more">
                View Case Study <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
      </div>
    </>
  )
}
function Split({ id, tag, title, children, reverse = false, scene, artwork }) {
  return (
    <section id={id} className={'wrap split ' + (reverse ? 'reverse' : '')}>
      {artwork || (
        <div className="visual">
          <Storyboard id={scene} />
        </div>
      )}
      <div>
        <small>{tag}</small>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}
export default function Home() {
  const { search } = useLocation()
  return (
    <>
      <section className="hero wrap">
        <div>
          <small>Your Technology Partner</small>
          <h1>
            Engineering Digital Solutions.
            <br />
            <em>Empowering Business Growth.</em>
          </h1>
          <p>
            We design, develop, and deliver scalable software, intelligent applications, and modern
            digital solutions that help businesses operate smarter, innovate faster, and grow with
            confidence.
          </p>
          <div className="actions">
            <CTA />
            <CTA outline to="/services">
              Explore Our Services
            </CTA>
          </div>
        </div>
        <HeroPhones />
      </section>
      <Technology />
      <Split
        id="about"
        tag="About SkyVaults"
        title="Your Partner in Digital Transformation"
        artwork={<Architecture />}
      >
        <p>
          Based in Coimbatore, India, we build web and mobile products, automate routine work and connect
          business data. Our team helps you plan the first release and supports the software after
          launch.
        </p>
        <Checks
          items={[
            'Business-focused engineering',
            'Scalable architecture',
            'End-to-end development',
            'Long-term technical support',
          ]}
        />
      </Split>
      <section className="soft" id="services">
        <div className="wrap">
          <small>Core services</small>
          <h2>Technology Solutions Built Around Your Business</h2>
          <p>Choose a service to explore delivery options, technologies and example projects.</p>
          <div className="bento">
            {[3, 0, 1, 7, 10, 9].map((id, i) => {
              const Icon = [Boxes, Globe, Smartphone, BrainCircuit, Cloud, ChartColumn][i]
              return (
                <Link key={id} to={services[id].path}>
                  <ServiceArt id={id} />
                  <Icon />
                  <h3>
                    {
                      [
                        'Custom Software Development',
                        'Web Application Development',
                        'Mobile Application Development',
                        'AI & Intelligent Automation',
                        'Cloud & Infrastructure',
                        'Data & Business Intelligence',
                      ][i]
                    }
                  </h3>
                  <ArrowUpRight />
                </Link>
              )
            })}
          </div>
          <CTA to="/services">Explore All Services</CTA>
        </div>
      </section>
      <Split
        tag="Business solutions"
        title="Solving Real Business Challenges Through Technology"
        scene={2}
        reverse
      >
        <p>
          Connect sales and operations so teams can follow an order from the first enquiry to the final
          invoice.
        </p>
        <Checks
          items={[
            'ERP Solutions',
            'CRM Platforms',
            'Billing & Inventory Management',
            'Business Intelligence Dashboards',
          ]}
        />
        <ServiceLink s={services[5]} />
      </Split>
      <Split
        tag="Digital products"
        title="From Online Orders to Fulfilment"
        scene={3}
      >
        <p>Let customers place orders online, then route exceptions to the right people for review.</p>
        <Checks
          items={[
            'E-commerce Platforms',
            'Workflow Automation',
            'SaaS Product Development',
            'Enterprise Management Systems',
          ]}
        />
        <ServiceLink s={services[4]} />
      </Split>
      <section className="soft" id="industries">
        <div className="wrap">
          <small>Industries we serve</small>
          <h2>Technology Expertise Across Industries</h2>
          <Industries key={search} />
        </div>
      </section>
      <section className="wrap" id="portfolio">
        <small>Featured projects</small>
        <h2>Turning Ideas into Impactful Digital Products</h2>
        <Portfolio />
      </section>
      <Split
        tag="Why SkyVaults"
        title="Built on Expertise. Driven by Results."
        scene={4}
        reverse
      >
        <p>
          Our experienced development team starts with your business priorities and selects a modern
          technology stack to fit.
        </p>
        <Checks
          items={[
            'Secure and scalable solutions',
            'Transparent communication',
            'Quality-focused development',
            'Post-deployment support',
          ]}
        />
      </Split>
      <section className="wrap">
        <small>Development process</small>
        <h2>From Vision to Deployment</h2>
        <Process />
      </section>
      <section id="careers" className="wrap careers">
        <div>
          <small>Careers</small>
          <h2>Build Your Future with SkyVaults</h2>
          <p>Explore internships, project collaborations and openings at SkyVaults.</p>
        </div>
        <CTA outline to="/careers">
          Explore Careers
        </CTA>
      </section>
      <Contact />
    </>
  )
}
