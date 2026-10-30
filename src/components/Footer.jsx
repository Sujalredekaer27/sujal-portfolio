import { SITE } from '../utils/constants'
import { socialLinks } from '../data/socialLinks'

export default function Footer() {
  return (
    <footer className="mt-6 bg-footer text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center">
        <div>
          <p className="hand text-2xl font-bold leading-none">{SITE.name}</p>
          <p className="mt-1 text-sm text-white/70">B.Tech CSE &nbsp;|&nbsp; Aspiring Software Engineer</p>
        </div>

        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-3">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  className="text-white/80 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-white/60">
            © {SITE.year} {SITE.name} &nbsp;|&nbsp; Built with React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
