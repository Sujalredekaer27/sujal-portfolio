import { FaGithub } from 'react-icons/fa'
import { LuExternalLink, LuCalendar } from 'react-icons/lu'

export default function ProjectCard({ project }) {
  const {
    title,
    period,
    description,
    tags,
    icon: Icon,
    image,
    liveUrl,
    githubUrl,
    card,
    iconWrap,
    tag,
  } = project

  return (
    <article
      className={`flex flex-col rounded-2xl border p-6 transition-transform hover:-translate-y-1 ${card}`}
    >
      <div className="flex items-center gap-3">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${iconWrap}`}>
          <Icon size={24} />
        </span>
        <div>
          <h3 className="text-lg font-bold leading-tight text-ink">{title}</h3>
          {period && (
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
              <LuCalendar size={14} /> {period}
            </p>
          )}
        </div>
      </div>

      {image && (
        <img
          src={image}
          alt={`${title} screenshot`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
          className="mt-5 aspect-video w-full rounded-lg object-cover"
        />
      )}

      <p className="mt-4 flex-1 text-base leading-relaxed text-muted">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className={`rounded-md px-3 py-1 text-sm font-semibold ${tag}`}>
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <a href={liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
          View Project <LuExternalLink size={15} />
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm font-bold text-ink hover:text-brand"
        >
          <FaGithub size={18} /> GitHub
        </a>
      </div>
    </article>
  )
}
