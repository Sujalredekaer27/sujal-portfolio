import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="section-title">Skills</h2>
      <p className="mt-2 text-base text-muted">Technologies and concepts I work with.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {skills.map(({ title, icon: Icon, items, card, iconWrap }) => (
          <article key={title} className={`rounded-2xl border p-6 ${card}`}>
            <div className="flex items-center gap-3">
              <span className={`flex h-12 w-12 items-center justify-center rounded-full ${iconWrap}`}>
                <Icon size={24} />
              </span>
              <h3 className="text-lg font-bold text-ink">{title}</h3>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2.5">
              {items.map(({ name, icon: ItemIcon }) => (
                <li
                  key={name}
                  className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[15px] font-semibold text-ink"
                >
                  <ItemIcon size={18} className="shrink-0 text-brand" />
                  {name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
