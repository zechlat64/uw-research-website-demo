import postgres from 'postgres'

const sql = postgres(process.env.DATABASE_URL!)

const LABEL_TO_KEY: Record<string, string> = {
  'Chinook':        'Chin',
  'Jack Chinook':   'JChin',
  'Steelhead':      'Stlhd',
  'Wild Steelhead': 'WStlhd',
  'Sockeye':        'Sock',
  'Coho':           'Coho',
  'Jack Coho':      'JCoho',
  'Shad':           'Shad',
  'Bull Trout':     'BTrout',
  'Chum':           'Chum',
  'Pink':           'Pink',
  'Lamprey Day':    'LmpryDay',
  'Lamprey Night':  'LmpryNight',
  'Lamprey LPS':    'LmpryLPS',
}

const SPECIES_LABELS: Record<string, string> = {
  Chin:      'Chinook',
  JChin:     'Jack Chinook',
  Stlhd:     'Steelhead',
  WStlhd:    'Wild Steelhead',
  Sock:      'Sockeye',
  Coho:      'Coho',
  JCoho:     'Jack Coho',
  Shad:      'Shad',
  BTrout:    'Bull Trout',
  Chum:      'Chum',
  Pink:      'Pink',
  LmpryDay:  'Lamprey Day',
  LmpryNight:'Lamprey Night',
  LmpryLPS:  'Lamprey LPS',
}

export async function GET() {
  try {
    const rows = await sql<{ date: string; species: string; count: number; is_10yr_avg: boolean }[]>`
      SELECT date, species, count, is_10yr_avg
      FROM adult_passage
    `
    const series: Record<string, [number, number][]> = {}
    const tenYrSeries: Record<string, [number, number][]> = {}
    const speciesSet = new Set<string>()
    const tenYrSpeciesSet = new Set<string>()

    for (const row of rows) {
      const key = LABEL_TO_KEY[row.species] ?? row.species
      const d = new Date(row.date)
      const ts = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
      const val = row.count < 0 ? 0 : row.count

      if (row.is_10yr_avg) {
        const tenYrKey = `${key}10Yr`
        if (!tenYrSeries[tenYrKey]) tenYrSeries[tenYrKey] = []
        tenYrSeries[tenYrKey].push([ts, val])
        tenYrSpeciesSet.add(key)
      } else {
        if (!series[key]) series[key] = []
        series[key].push([ts, val])
        speciesSet.add(key)
      }
    }

    const species = [...speciesSet].map(key => ({
      key,
      label: SPECIES_LABELS[key] ?? key,
      has10Yr: tenYrSpeciesSet.has(key),
    }))
    console.log(species[0])
    return Response.json({ series, tenYrSeries, species })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return Response.json({ error: message }, { status: 500 })
  }
}
