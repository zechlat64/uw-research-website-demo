import Link from 'next/link'
import Image from 'next/image'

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
          <Image
            src="/Logos and Icons/CBR Research Logo.png"
            alt="Columbia Basin Research"
            width={270}
            height={72}
            className="object-contain"
          />
        </Link>
        <div className="text-right text-white leading-snug flex flex-col items-end gap-1">
          <Image
            src="/Logos and Icons/UW-Wordmark_center_white.png"
            alt="University of Washington"
            width={240}
            height={64}
            className="object-contain"
          />
          <div className="text-[13px] text-slate-300 tracking-wide">School of Aquatic and Fishery Sciences</div>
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
