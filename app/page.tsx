import Header from './components/Header'
import Footer from './components/Footer'

const featureCards = [
  {
    title: 'Facilitating Access',
    description: 'Data on fishes and conditions, and tools for visualizations and predictions',
  },
  {
    title: 'Conducting Research',
    description: 'Fish and river models, statistical packages, presentations and publications',
  },
  {
    title: 'Making Connections',
    description: 'Collaborators, practitioners, stakeholders, students, data, knowledge, and experiences',
  },
]

const featuredTiles = [
  {
    region: 'Columbia River',
    name: 'DART',
    href: 'data',
    bg: 'linear-gradient(160deg, #4a7c59 0%, #2d5a3d 35%, #3a7a6a 65%, #2a5e7a 100%)',
  },
  {
    region: 'Columbia River',
    name: 'Inseason\nForecasts',
    bg: 'linear-gradient(160deg, #3a6e8a 0%, #2a5270 35%, #4a7a6a 65%, #3a6a55 100%)',
  },
  {
    region: 'Sacramento River',
    name: 'Fish Model',
    bg: 'linear-gradient(160deg, #2a4a6a 0%, #1e3d5a 35%, #3a6a7a 65%, #4a7a5a 100%)',
  },
  {
    region: 'California Central Valley',
    name: 'SacPAS',
    bg: 'linear-gradient(160deg, #6a7a8a 0%, #4a6070 35%, #2a4e6a 65%, #5a7a8a 100%)',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero */}
      <section
        className="relative flex items-end"
        style={{
          minHeight: '260px',
          background:
            'linear-gradient(160deg, #5b8fa8 0%, #3e6e82 25%, #6a7d60 55%, #8a7a50 75%, #7a8f70 100%)',
        }}
      >
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 px-8 py-10 max-w-xl">
          <p className="text-white text-lg leading-relaxed font-medium" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>
            Providing data and analytical tools for science-based decision making and management of regulated rivers and fishes
          </p>
        </div>
      </section>

      {/* Feature cards */}
      <section className="bg-white py-10 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6">
          {featureCards.map(({ title, description }) => (
            <div key={title} className="border border-slate-200 p-6 text-center">
              <div className="inline-block border-2 border-[#2a7ab5] px-5 py-1.5 mb-4">
                <h3 className="text-[#2a7ab5] text-sm font-semibold tracking-wide">{title}</h3>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured tiles on panoramic background */}
      <section className="py-10 px-8" style={{ background: '#7db8ca' }}>
        <div className="max-w-3xl mx-auto grid grid-cols-2 gap-x-5 gap-y-13">
          {featuredTiles.map(({ region, name, href, bg }) => (
            <a
              key={name}
              href={href || "#"}
              className="relative block overflow-hidden"
              style={{ aspectRatio: '2/1' }}
            >
              {/* Photo background */}
              <div className="absolute inset-0" style={{ background: bg }} />
              {/* Dark gradient overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              {/* Text */}
              <div className="absolute top-0 left-0 p-4">
                <p className="text-white text-[10px] font-semibold tracking-widest uppercase mb-0.5">
                  {region}
                </p>
                {name.includes('\n') ? (
                  name.split('\n').map((line) => (
                    <p key={line} className="text-white text-2xl font-bold leading-tight">
                      {line}
                    </p>
                  ))
                ) : (
                  <p className="text-white text-3xl font-bold leading-tight">{name}</p>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer full />
    </div>
  )
}
