import fs from 'fs'
import path from 'path'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import AdultMgChart from '../components/AdultMgChart'

const tabs = [
  'GraphicArt',
  'Daily Counts',
  'Quick Look',
  'Basin Summary',
  'Project Summary',
  'Annual Summary',
  'Monthly Summary',
  'Ladder Summary',
  'Historical Run Timing',
]

const credits = [
  'U.S. Army Corps of Engineers',
  'NMFS',
  'Douglas #',
  'Grant #',
  'Yakima Klickitat Fisheries Project #',
  'Colville Tribes Fish & Wildlife (OBMEP)#',
  'Oregon Department of Fish & Wildlife #',
]

function parseCsv(): [number, number][] {
  const csv = fs.readFileSync(
    path.join(process.cwd(), 'data', 'adultDaily_Chin_BON_2025.csv'),
    'utf8'
  )
  return csv
    .trim()
    .split('\n')
    .map((line) => {
      const [date, count] = line.split(',')
      const [month, day] = date.split('/').map(Number)
      const ts = Date.UTC(2025, month - 1, day)
      return [ts, Math.max(0, Number(count))]
    })
}

export default function DataPage() {
  const chartData = parseCsv()
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-2 text-xs text-slate-500">
        <Link href="/" className="text-[#2a7ab5] hover:underline">Home</Link>
        <span className="mx-1.5">/</span>
        <span>Columbia River DART (Data Access in Real Time)</span>
      </div>

      {/* Page title and credits */}
      <div className="px-6 pt-5 pb-4 border-b border-slate-200">
        <h1 className="text-xl font-bold text-slate-800 mb-2">
          DART Adult Passage Counts Columbia Basin &ldquo;Quick Look&rdquo;
        </h1>
        <p className="text-xs text-slate-600 leading-relaxed">
          Data Courtesy of{' '}
          {credits.map((credit, i) => (
            <span key={credit}>
              <Link href="#" className="text-[#2a7ab5] hover:underline">{credit}</Link>
              {i < credits.length - 1 && (i === credits.length - 2 ? ' and ' : ', ')}
            </span>
          ))}
        </p>
        <p className="text-xs text-slate-600 mt-1">
          Adult Passage Counts Queries
        </p>
      </div>

      {/* Tab navigation */}
      <div className="border-b border-slate-300 px-4">
        <nav className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`px-3.5 py-2.5 text-xs whitespace-nowrap border-b-2 transition-colors ${
                tab === 'Quick Look'
                  ? 'border-[#2a7ab5] text-[#2a7ab5] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Main content — charts go here */}
      <main className="flex gap-6 p-8">
        <div className="flex-shrink-0">
          <AdultMgChart data={chartData} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
