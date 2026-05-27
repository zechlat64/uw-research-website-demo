import Header from './components/Header'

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
  { region: 'Columbia River', name: 'DART', nameSize: 'text-3xl' },
  { region: 'Columbia River', name: 'Inseason\nForecasts', nameSize: 'text-xl' },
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
      <section
        className="py-10 px-8"
        style={{
          background:
            'linear-gradient(to right, #1e3e52 0%, #2e5260 40%, #3a5e5a 70%, #2a4a50 100%)',
        }}
      >
        <div className="max-w-5xl mx-auto flex gap-6">
          {featuredTiles.map(({ region, name, nameSize }) => (
            <a
              key={name}
              href="#"
              className="bg-white hover:bg-slate-50 transition-colors cursor-pointer w-52 shrink-0"
            >
              <div className="bg-[#1c3d52] px-4 py-1.5">
                <p className="text-white text-[10px] font-semibold tracking-widest uppercase">{region}</p>
              </div>
              <div className="px-4 py-5">
                {name.includes('\n') ? (
                  <>
                    <p className={`text-[#1c3d52] font-bold leading-snug ${nameSize}`}>{name.split('\n')[0]}</p>
                    <p className={`text-[#1c3d52] font-bold leading-snug ${nameSize}`}>{name.split('\n')[1]}</p>
                  </>
                ) : (
                  <p className={`text-[#1c3d52] font-bold ${nameSize}`}>{name}</p>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
