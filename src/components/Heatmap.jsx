import { useState } from 'react'
import { DSA_STATS } from '../utils/constants'

const card = (theme) =>
  `https://leetcard.jacoblin.cool/${DSA_STATS.username}?theme=${theme}&ext=heatmap`

export default function Heatmap() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <p className="card p-6 text-base text-muted">
        My LeetCode activity couldn’t load right now.{' '}
        <a
          href={DSA_STATS.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-brand hover:underline"
        >
          View it on LeetCode
        </a>
        .
      </p>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl">
      <img
        src={card('light')}
        alt={`LeetCode stats and activity heatmap for ${DSA_STATS.username}`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="block w-full dark:hidden"
      />
      <img
        src={card('dark')}
        alt={`LeetCode stats and activity heatmap for ${DSA_STATS.username}`}
        loading="lazy"
        onError={() => setFailed(true)}
        className="hidden w-full dark:block"
      />
    </div>
  )
}
