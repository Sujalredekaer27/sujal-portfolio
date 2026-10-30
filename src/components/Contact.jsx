import { useState } from 'react'
import { LuMail, LuSend } from 'react-icons/lu'
import { socialLinks, emailLink, phoneLink, locationRow } from '../data/socialLinks'
import { SITE } from '../utils/constants'

const contactRows = [emailLink, phoneLink, locationRow, ...socialLinks]

const inputClass =
  'w-full rounded-lg border border-line bg-surface px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="section-title">Let’s Get In Touch</h2>
      <p className="mt-2 text-base text-muted">
        I’m currently looking for Software Engineering / SDE opportunities.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border p-8 tint-accent">
          <span className="flex h-14 w-14 items-center justify-center rounded-full chip-accent">
            <LuMail size={26} />
          </span>
          <h3 className="mt-5 text-xl font-bold text-ink">Reach me anywhere</h3>
          <p className="mt-2 text-base text-muted">
            Open to internships, full-time roles and interesting collaborations.
          </p>

          <ul className="mt-6 space-y-3">
            {contactRows.map(({ name, handle, url, icon: Icon }) => {
              const inner = (
                <>
                  <Icon size={20} className="shrink-0" /> {handle}
                </>
              )
              const cls = 'flex items-center gap-3 text-base font-semibold text-ink'
              return (
                <li key={name}>
                  {url ? (
                    <a
                      href={url}
                      target={url.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className={`${cls} break-all hover:text-brand`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <p className={cls}>{inner}</p>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              name="name"
              value={form.name}
              onChange={update}
              required
              placeholder="Your name"
              aria-label="Your name"
              className={inputClass}
            />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={update}
              required
              placeholder="Your email"
              aria-label="Your email"
              className={inputClass}
            />
          </div>
          <textarea
            name="message"
            value={form.message}
            onChange={update}
            required
            rows={5}
            placeholder="Your message"
            aria-label="Your message"
            className={inputClass}
          />
          <button type="submit" className="btn-primary w-full">
            Send Message <LuSend size={17} />
          </button>
        </form>
      </div>
    </section>
  )
}
