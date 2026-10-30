import { LuArrowRight, LuDownload } from 'react-icons/lu'
import { SITE } from '../utils/constants'
import { socialLinks } from '../data/socialLinks'

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 md:pt-16">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="hand text-3xl text-ink">Hi, I’m</p>
          <h1 className="hand mt-1 text-6xl font-bold leading-none text-ink sm:text-7xl">
            {SITE.firstName} <span className="gradient-text">{SITE.lastName}</span>
          </h1>
          <p className="hand mt-3 text-2xl font-semibold text-ink">{SITE.role}</p>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{SITE.intro}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View Projects <LuArrowRight size={16} />
            </a>
            <a href={SITE.resume} download className="btn-outline">
              <LuDownload size={16} /> Download Resume
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-6">
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand"
                >
                  <Icon size={18} /> {name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex w-full max-w-lg items-start justify-center gap-8 pb-14 pt-6">
          <div className="relative w-64 shrink-0 rotate-3 rounded-sm bg-white p-3 pb-10 shadow-xl sm:w-72">
            <span className="absolute -left-6 -top-3 h-6 w-20 -rotate-45 bg-[var(--acc)] opacity-80" />
            <img
              src="/profile.jpg"
              alt="Portrait of Sujal Redekar"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <p className="hand mt-6 hidden -rotate-6 text-3xl leading-tight text-brand sm:block md:hidden lg:block">
            Better
            <br />
            Code
            <br />
            Better
            <br />
            Tomorrow ☺
          </p>

          <div className="hand absolute -bottom-0 right-0 -rotate-6 rounded-md chip-accent max-w-[85%] px-4 py-2.5 text-base font-semibold leading-tight shadow-lg sm:px-5 sm:py-3 sm:text-lg">
            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-[var(--acc)] animate-pulse" />
            Open to SDE / Software
            <br />
            <span className="ml-5">Engineering Opportunities</span>
          </div>
        </div>
      </div>
    </section>
  )
}
