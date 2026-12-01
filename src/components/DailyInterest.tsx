import type { Campaign } from '../types'

export function DailyInterest({ campaigns }: { campaigns: Campaign[] }) {
  // No active campaign: hide the module (no placeholder in production).
  if (campaigns.length === 0) return null

  const featured = campaigns.find((c) => c.featured) ?? campaigns[0]
  const others = campaigns.filter((c) => c.id !== featured.id)

  return (
    <section id="daily-interest" className="container section" aria-labelledby="daily-interest-title">
      <h2 id="daily-interest-title">Daily Interest</h2>
      <div className="campaign-layout">
        <a className="campaign campaign-featured" href={featured.href}>
          <h3>{featured.title}</h3>
          <p>{featured.description}</p>
        </a>
        <div className="campaign-side">
          {others.map((c) => (
            <a key={c.id} className="campaign" href={c.href}>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
