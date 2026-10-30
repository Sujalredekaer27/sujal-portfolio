import { LuFileText, LuDownload } from 'react-icons/lu'
import { SITE } from '../utils/constants'

export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 tint md:flex-row md:items-center">
        <div className="flex items-center gap-5">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full chip">
            <LuFileText size={30} />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-ink">My Resume</h2>
            <p className="mt-1 text-base text-muted">
              Want to know more about my skills, projects and education?
            </p>
          </div>
        </div>
        <a href={SITE.resume} download className="btn-primary shrink-0">
          <LuDownload size={17} /> Download Resume
        </a>
      </div>
    </section>
  )
}
