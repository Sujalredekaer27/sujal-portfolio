import { LuArrowRight, LuTimer } from 'react-icons/lu'
import { SiLeetcode } from 'react-icons/si'
import { DSA_STATS } from '../utils/constants'
import Heatmap from './Heatmap'

export default function DSA() {
  return (
    <section id="dsa" className="mt-6 bg-band py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-brand">
          <LuTimer size={24} /> DSA / Problem Solving
        </h2>
        <p className="mt-2 text-base text-muted">
          I regularly practice Data Structures &amp; Algorithms using Java. This is my live LeetCode
          activity.
        </p>

        <div className="mt-8">
          <Heatmap />
        </div>

        <div className="mt-6 flex justify-center">
          <a href={DSA_STATS.profileUrl} target="_blank" rel="noreferrer" className="btn-outline">
            <SiLeetcode size={18} /> View LeetCode Profile <LuArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
