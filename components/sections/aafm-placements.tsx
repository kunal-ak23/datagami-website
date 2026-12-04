import Link from "next/link"
import placements from "@/lib/data/aafm-placements.json"
import { Block } from "@/components/sections/aafm-blocks"

const featuredIds = [8, 9, 24, 25, 38, 49]

export function AafmPlacements({ compact = false }: { compact?: boolean }) {
  const featured = placements.filter((entry) => featuredIds.includes(entry.id))
  return (
    <div id="placements" className="scroll-mt-24">
      <Block title="AAFM placement companies and roles"
        description="Explore companies and role profiles listed by AAFM’s placement services, spanning banking, wealth management, research and operations." shaded>
        <p className="mb-8 text-center text-sm text-muted-brand">
          61 companies in the AAFM directory · 17 pan-India · 10 regional · 34 local
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((entry) => (
            <div key={entry.id} className="glass-card dark:liquid-glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-dark">{entry.company}</h3>
              <p className="mt-3 text-sm text-body">{entry.role}</p>
              <p className="mt-2 text-sm text-muted-brand">{entry.location}</p>
            </div>
          ))}
        </div>
        {compact ? (
          <p className="mt-6 text-center">
            <Link href="/services/education/aafm#placements" className="font-medium text-dark underline underline-offset-4 hover:text-brand">
              Explore all 61 companies and role profiles
            </Link>
          </p>
        ) : (
          <details className="mt-6 rounded-xl border border-border-custom p-5">
            <summary className="cursor-pointer font-semibold text-dark">View all 61 companies and role profiles</summary>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {placements.map((entry) => (
                <li key={entry.id} className="rounded-lg border border-border-custom p-4">
                  <h3 className="font-semibold text-dark">{entry.company}</h3>
                  <p className="mt-2 text-sm text-body">{entry.role}</p>
                  <p className="mt-2 text-sm text-muted-brand">{entry.location}</p>
                </li>
              ))}
            </ul>
          </details>
        )}
        <p className="mt-6 text-sm text-muted-brand">
          Source: AAFM placement services directory. Listed roles are examples from the directory, not current vacancies or guaranteed placements for a particular programme. Eligibility and employer selection apply.
        </p>
        <p className="mt-4">
          <Link href="/contact#enquiry" className="font-medium text-dark underline underline-offset-4 hover:text-brand">
            Discuss career preparation and placement support
          </Link>
        </p>
      </Block>
    </div>
  )
}
