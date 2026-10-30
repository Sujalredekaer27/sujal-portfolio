import { LuAward, LuExternalLink } from 'react-icons/lu'
import { certificates } from '../data/certificates'

export default function Certificates() {
  return (
    <section id="certificates" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="section-title">Certificates</h2>
      <p className="mt-2 text-base text-muted">Courses and certifications I’ve completed.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {certificates.map(({ id, title, issuer, detail, url }) => (
          <article key={id} className="card flex items-center gap-5 p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full chip">
              <LuAward size={28} />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-bold leading-snug text-ink">{title}</h3>
              <p className="mt-1 text-sm text-muted">
                {issuer} &middot; {detail}
              </p>
              {url && (
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  View Certificate <LuExternalLink size={14} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
