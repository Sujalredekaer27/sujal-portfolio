import { achievements } from '../data/achievements'

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="section-title">Achievements</h2>
      <p className="mt-2 text-base text-muted">Milestones along the way.</p>

      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {achievements.map(({ icon: Icon, title, detail }) => (
          <li
            key={title}
            className="flex flex-col gap-4 rounded-2xl border p-6 tint-accent transition-transform hover:-translate-y-1"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full chip-accent">
              <Icon size={24} />
            </span>
            <div>
              <h3 className="text-lg font-bold leading-snug text-ink">{title}</h3>
              <p className="mt-2 text-base text-muted">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
