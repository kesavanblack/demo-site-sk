import React, { useState, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { Phone, Mail, MessageCircle } from 'lucide-react'
import { services, budgets, timelines, phone, email, wa } from './data'
export default function Contact() {
  const { search } = useLocation(),
    chosen = services.find((s) => s.slug === new URLSearchParams(search).get('service'))
  const [status, set] = useState(''),
    ref = useRef(null)
  const fields = [
    ['name', 'Full Name'],
    ['company', 'Company Name'],
    ['email', 'Business Email', 'email'],
    ['phone', 'Phone Number', 'tel'],
    ['service', 'Required Service', services.map((s) => s.title)],
    ['budget', 'Estimated Project Budget', budgets],
    ['timeline', 'Expected Timeline', timelines],
    ['requirements', 'Project Requirements', 'long'],
  ]
  const data = () => Object.fromEntries([...new FormData(ref.current)].map(([k, v]) => [k, v.trim()]))
  function submit(e) {
    e.preventDefault()
    const values = data()
    if (status.startsWith('Sending')) return
    if (
      !Object.values(values).every(Boolean) ||
      values.requirements.length < 10 ||
      !/^\+?[0-9 ()-]+$/.test(values.phone) ||
      !/^\d{7,15}$/.test(values.phone.replace(/\D/g, ''))
    ) {
      set(
        'Check your phone number and complete every field. Please describe your project in at least 10 characters.',
      )
      return
    }
    if (e.nativeEvent.submitter?.value === 'save') return save(values)
    const message = [
      'Hello SkyVaults IT Solutions, I would like to discuss a project.',
      ...fields.map(([key, label]) => label + ': ' + values[key]),
    ].join('\n')
    const url = wa + encodeURIComponent(message)
    set('Review the draft in WhatsApp and tap Send to complete your enquiry.')
    window.location.assign(url)
  }
  async function save(values) {
    set('Sending…')
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      })
      const result = await res.json()
      if (res.status !== 201 || !result.id) throw Error()
      ref.current.reset()
      set('Enquiry saved. Your reference is ' + result.id + '.')
    } catch {
      set('We could not confirm receipt. Check your details and try again or use WhatsApp.')
    }
  }
  return (
    <section className="soft" id="contact">
      <div className="wrap contact">
        <div>
          <small>Project consultation</small>
          <h2>Let's Build Your Next Digital Solution</h2>
          <p>
            Have a business challenge or a new product idea? Connect with our team to discuss how
            technology can help bring your vision to life.
          </p>
          <a href="tel:+919345134420">
            <Phone />
            {phone}
          </a>
          <a href={'mailto:' + email}>
            <Mail />
            {email}
          </a>
          <p className="hint">
            Send Enquiry opens WhatsApp with your details. Prefer a callback? Save the enquiry here
            instead.
          </p>
        </div>
        <form ref={ref} onSubmit={submit} onChange={() => status !== 'Sending…' && set('')}>
          {fields.map(([name, label, type]) => (
            <label key={name + (name === 'service' ? search : '')}>
              {label}
              {Array.isArray(type) ? (
                <select
                  name={name}
                  required
                  defaultValue={name === 'service' ? chosen?.title || '' : ''}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {type.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              ) : type === 'long' ? (
                <textarea
                  name={name}
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  placeholder="What would you like to build?"
                />
              ) : (
                <input
                  name={name}
                  type={type || 'text'}
                  autoComplete={name === 'company' ? 'organization' : name === 'phone' ? 'tel' : name}
                  maxLength={name === 'phone' ? 24 : name === 'email' ? 254 : 120}
                  required
                />
              )}
            </label>
          ))}
          <button className="btn" type="submit" value="whatsapp" disabled={status.startsWith('Sending')}>
            <MessageCircle size={20} />
            Send Enquiry
          </button>
          <button className="save" type="submit" value="save" disabled={status.startsWith('Sending')}>
            {status.startsWith('Sending') ? status : 'Request a callback instead'}
          </button>
          <div role="status">{status}</div>
        </form>
      </div>
    </section>
  )
}
