import Link from 'next/link'

type LinkItem = { label: string; href: string; isSubheader?: boolean } | null

const dartLinks: LinkItem[] = [
  { label: 'Adult Passage Counts', href: '#' },
  { label: 'Adult Passage Quick Look', href: '#' },
  { label: 'ESU/DPS Populations', href: '#' },
  { label: 'PIT Tag Juvenile Passage', href: '#' },
  { label: 'PIT Tag Adult Returns', href: '#' },
  { label: 'SAR Survival', href: '#' },
  null,
  { label: 'Columbia Basin Conditions', href: '#' },
  { label: 'River Environment', href: '#' },
  { label: 'Streamflow & Temperature', href: '#' },
  { label: 'Hourly Water Quality', href: '#' },
  null,
  { label: 'Overview', href: '#' },
  { label: 'DART News & Announcements', href: '#' },
]

const predictionsLinks: LinkItem[] = [
  { label: 'Snake River Smolt Passage', href: '#' },
  { label: 'Chelan Smolt Passage', href: '#' },
  { label: 'Adult Passage', href: '#' },
  { label: 'Water Quality', href: '#' },
  null,
  { label: 'TRENDS', href: '#', isSubheader: true },
  { label: 'Columbia Basin Annual Trends', href: '#' },
  { label: 'ROSTER Results', href: '#' },
  null,
  { label: 'Dam Conditions', href: '#' },
  { label: 'Reservoir Conditions', href: '#' },
]

const toolsLinks: LinkItem[] = [
  { label: 'ATLAS', href: '#' },
  { label: 'Basin TribPit', href: '#' },
  { label: 'Branch', href: '#' },
  { label: 'failCompare', href: '#' },
  { label: 'PitPro', href: '#' },
  { label: 'ROSTER', href: '#' },
  { label: 'SampleSize', href: '#' },
  { label: 'SURPH', href: '#' },
  { label: 'USER', href: '#' },
  null,
  { label: 'COMPASS Model', href: '#' },
  { label: 'Vitality Model', href: '#' },
]

const sacpasLinks: LinkItem[] = [
  { label: 'Data Queries & Alerts', href: '#' },
  { label: 'Temperature Thresholds', href: '#' },
  { label: 'Juvenile Monitoring & Sampling', href: '#' },
  { label: 'Juvenile Salvage & Loss', href: '#' },
  { label: 'River Conditions', href: '#' },
  null,
  { label: 'Smelt Monitoring Team', href: '#' },
  { label: 'Salmon Monitoring Team', href: '#' },
  { label: 'Stanislaus Monitoring Team', href: '#' },
  null,
  { label: 'Fish Model', href: '#' },
  { label: 'Model Support Tools', href: '#' },
  { label: 'Delta STARS', href: '#' },
  { label: 'Loss and Salvage Predictor', href: '#' },
]

const columns = [
  { heading: 'Columbia River DART', links: dartLinks },
  { heading: 'Predictions', links: predictionsLinks },
  { heading: 'Tools', links: toolsLinks },
  { heading: 'SACPAS', links: sacpasLinks },
]

function LinkColumn({ heading, links }: { heading: string; links: LinkItem[] }) {
  return (
    <div>
      <p className="text-white text-[11px] font-bold tracking-widest uppercase mb-3">{heading}</p>
      <ul className="space-y-1">
        {links.map((item, i) =>
          item === null ? (
            <li key={i} className="h-3" />
          ) : item.isSubheader ? (
            <li key={item.label} className="pt-1">
              <p className="text-white text-[11px] font-bold tracking-widest uppercase">{item.label}</p>
            </li>
          ) : (
            <li key={item.label}>
              <Link href={item.href} className="text-white/80 text-[13px] hover:text-white transition-colors">
                {item.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </div>
  )
}

export default function Footer({ full = false }: { full?: boolean }) {
  return (
    <footer style={{ background: 'linear-gradient(180deg, #0d3d52 0%, #0a2f40 100%)' }}>
      {full && (
        <div className="max-w-6xl mx-auto px-8 py-10 grid grid-cols-4 gap-8 border-b border-white/10">
          {columns.map((col) => (
            <LinkColumn key={col.heading} heading={col.heading} links={col.links} />
          ))}
        </div>
      )}

      <div className="px-8 py-6 text-center">
        <p className="text-white text-sm mb-3">
          <span className="font-semibold">Questions? Requests? Contact:</span>{' '}
          <a href="mailto:web@cbr.washington.edu" className="hover:underline">
            web@cbr.washington.edu
          </a>
          <span className="inline-flex items-center ml-4 bg-white rounded-full px-3 py-1 gap-1.5">
            <input
              type="text"
              placeholder="Search CBR..."
              className="text-xs text-slate-600 outline-none bg-transparent w-28"
            />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
        </p>
        <p className="text-white/70 text-xs">
          Columbia Basin Research &bull; School of Aquatic &amp; Fishery Sciences &bull; College of the Environment &bull; University of Washington
        </p>
      </div>
    </footer>
  )
}
