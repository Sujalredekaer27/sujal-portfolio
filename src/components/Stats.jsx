import { STATS } from '../utils/constants'

export default function Stats() {
  return (
    <section aria-label="Quick stats" className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="brush-band px-6 py-6 sm:px-10">
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {STATS.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex items-center gap-4 lg:justify-center lg:px-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand/40 text-brand">
                <Icon size={22} />
              </span>
              <div>
                <p className="hand text-3xl font-bold leading-none text-ink">{value}</p>
                <p className="mt-1 text-sm text-muted">{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
