import { LuGraduationCap } from 'react-icons/lu'
import codingImg from '../assets/images/coding.png'
import { EDUCATION, QUOTE } from '../utils/constants'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.1fr_0.7fr]">
        <div>
          <h2 className="section-title">About Me</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            I’m a B.Tech Computer Science Engineering student who enjoys building full-stack tools and business applications with Java, Python and the MERN stack. I’m comfortable across custom front-ends and back-end services, RESTful APIs, and relational and non-relational databases, and I like turning requirements into working, deployed software.
          </p>

          <div className="card mt-6 flex items-center gap-4 p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full chip-accent">
              <LuGraduationCap size={22} />
            </span>
            <div className="text-sm">
              <p className="font-bold text-ink">{EDUCATION.degree}</p>
              <p className="text-muted">{EDUCATION.college}</p>
              <p className="mt-1 text-sm text-muted">
                {EDUCATION.years} &nbsp;|&nbsp; CGPA: {EDUCATION.cgpa}
              </p>
            </div>
          </div>
        </div>

        <img
          src={codingImg}
          alt="Laptop with code on a wooden desk"
          className="h-56 w-full rounded-xl object-cover shadow-md lg:h-64"
        />

        <figure className="hand rotate-1 rounded-xl tint-accent border p-6 shadow-md">
          <span className="text-4xl leading-none text-ink">“</span>
          <blockquote className="-mt-2 text-2xl leading-snug text-ink">{QUOTE.text}</blockquote>
          <figcaption className="mt-4 text-lg text-muted">— {QUOTE.author}</figcaption>
        </figure>
      </div>
    </section>
  )
}
