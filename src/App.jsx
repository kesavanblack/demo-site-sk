import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import Careers from './Careers'
import Detail from './Detail'
import { Header, Footer } from './shared'
import { pages } from './data'
import Home from './Home'
import { PageMotion } from './Motion'
class Boundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <section className="wrap">
        This page could not load. <a href={import.meta.env.BASE_URL}>Return home</a>
      </section>
    ) : (
      this.props.children
    )
  }
}
function Pages({ path }) {
  if (path === '/') return <Home />
  if (path === '/careers' || path === '/careers/internships')
    return <Careers internships={path.endsWith('internships')} />
  return <Detail path={path} />
}
export default function App() {
  const { pathname: rawPath, hash, key } = useLocation(),
    pathname = rawPath.replace(/\/+$|\/index\.html$/, '') || '/',
    absolute =
      globalThis.location?.origin +
      import.meta.env.BASE_URL +
      (pathname === '/' ? '' : pathname.slice(1) + '/'),
    [up, show] = useState(false)
  useEffect(() => {
    const scroll = () => show(scrollY > 700)
    window.addEventListener('scroll', scroll)
    return () => window.removeEventListener('scroll', scroll)
  }, [])
  useEffect(() => {
    const meta = pages[pathname] || { title: 'Page not found | SkyVaults', desc: 'Page not found' }
    document.title = meta.title
    document.querySelector('meta[name="robots"]')?.remove()
    if (!pages[pathname]) {
      const tag = document.createElement('meta')
      tag.name = 'robots'
      tag.content = 'noindex'
      document.head.append(tag)
    }
    for (const [name, value] of Object.entries({
      description: meta.desc,
      'og:title': meta.title,
      'og:description': meta.desc,
      'og:url': absolute,
      canonical: absolute,
    })) {
      const tag = name === 'canonical' ? 'link' : 'meta',
        attr = tag === 'link' ? 'rel' : name.includes(':') ? 'property' : 'name'
      const el =
        document.querySelector(tag + '[' + attr + '="' + name + '"]') || document.createElement(tag)
      el.setAttribute(attr, name)
      el.setAttribute(tag === 'link' ? 'href' : 'content', value)
      if (!el.parentNode) document.head.append(el)
    }
    document.querySelector('#service-schema')?.remove()
    if (pathname.startsWith('/services/') && pages[pathname]) {
      const el = document.createElement('script')
      el.id = 'service-schema'
      el.type = 'application/ld+json'
      el.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: meta.title.split(' | ')[0],
        description: meta.desc,
        provider: { '@type': 'Organization', name: 'SkyVaults IT Solutions' },
      })
      document.head.append(el)
    }
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" key={pathname}>
        <Boundary>
          <PageMotion />
          <Pages path={pathname} />
        </Boundary>
      </main>
      <Footer />
      {up && (
        <button className="up" aria-label="Back to top" onClick={() => window.scrollTo(0, 0)}>
          <ArrowUp />
        </button>
      )}
    </>
  )
}
