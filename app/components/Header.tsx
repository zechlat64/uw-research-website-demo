import Link from 'next/link'

const navItems = [
  { label: 'Data', href: 'data' },
  { label: 'Predictions', href: '/' },
  { label: 'Trends', href: '/' },
  { label: 'Tools', href: '/' },
  { label: 'Publications', href: '/' },
  { label: 'About', href: '/' },
]

export default function Header() {
  return (
    <header>
      <div className="bg-[#1c3d52] flex items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-3 text-white hover:opacity-80 transition-opacity">
          <svg width="36" height="22" viewBox="0 0 36 22" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M32 11c-2.5-4-7-7-13-7.5L17 1 14 4.5C7 5 2.5 8 0 11c2.5 3 7 6 14 6.5L19 21l2.5-3.5c6-.5 10.5-3.5 13-6.5z" />
          </svg>
          <span className="text-sm font-bold tracking-[0.18em] uppercase">Columbia Basin Research</span>
        </Link>
        <div className="text-right text-white leading-snug">
          <div className="text-[11px] font-bold tracking-[0.1em] uppercase">
            University <span className="font-normal italic">of</span> Washington
          </div>
          <div className="text-[10px] text-slate-300 tracking-wide">School of Aquatic and Fishery Sciences</div>
        </div>
      </div>
      <nav className="bg-[#0f2230]">
        <ul className="flex px-2">
          {navItems.map(({ label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex items-center gap-1.5 px-4 py-2.5 text-white text-xs font-medium tracking-wide hover:bg-white/10 transition-colors"
              >
                {label}
                <svg width="8" height="5" viewBox="0 0 8 5" fill="currentColor" className="opacity-60 mt-px">
                  <path d="M0 0l4 5 4-5z" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
