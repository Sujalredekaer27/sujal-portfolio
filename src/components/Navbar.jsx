import { useState } from 'react'
import { LuMenu, LuX, LuSun, LuMoon } from 'react-icons/lu'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import useScrollSpy from '../hooks/useScrollSpy'
import { NAV_LINKS, NAV_IDS, SITE } from '../utils/constants'
import { socialLinks } from '../data/socialLinks'

const github = socialLinks.find((s) => s.name === 'GitHub')
const linkedin = socialLinks.find((s) => s.name === 'LinkedIn')

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(NAV_IDS)

  const linkClass = (id) =>
    `relative py-1 text-[15px] font-semibold transition-colors ${
      active === id ? 'text-brand' : 'text-muted hover:text-ink'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="text-2xl font-bold text-brand sm:text-3xl">
          <span className="hand text-3xl sm:text-4xl">{SITE.firstName}</span>{' '}
          <span className="hand text-3xl text-ink sm:text-4xl">{SITE.lastName}</span>
        </a>

        <ul className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass(id)}>
                {label}
                {active === id && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded bg-brand" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <a
            href={github.url}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden rounded-full p-2 text-ink hover:bg-line/60 sm:block"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={linkedin.url}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden rounded-full p-2 text-ink hover:bg-line/60 sm:block"
          >
            <FaLinkedin size={20} />
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="rounded-full p-2 text-ink hover:bg-line/60"
          >
            {theme === 'dark' ? <LuSun size={20} /> : <LuMoon size={20} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-full p-2 text-ink hover:bg-line/60 xl:hidden"
          >
            {open ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bg px-4 py-3 xl:hidden">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2 text-base font-semibold ${
                  active === id ? 'bg-line/60 text-brand' : 'text-muted'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
