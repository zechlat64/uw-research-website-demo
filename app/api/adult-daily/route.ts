import fs from 'fs'
import path from 'path'
import { parse } from 'csv-parse/sync'

const NON_SPECIES_COLS = new Set(['Project', 'Date', 'Chinook Run', 'TempC'])

const SPECIES_LABELS: Record<string, string> = {
  Chin:   'Chinook',
  Stlhd:  'Steelhead',
  WStlhd: 'Wild Steelhead',
  Sock:   'Sockeye',
  Coho:   'Coho',
  Shad:   'Shad',
}

export async function GET() {
  try {
    const csvText = fs.readFileSync(
      path.join(process.cwd(), 'data', 'adultDaily_All_BON_2025_10YearAvg.csv'),
      'utf8'
    )

    const records: Record<string, string>[] = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
      relax_column_count: true,
    })

    const speciesKeys = Object.keys(records[0] ?? {}).filter(
      col => !NON_SPECIES_COLS.has(col) && !col.endsWith('10Yr') && col.trim() !== ''
    )

    const tenYrAvgKeys = Object.keys(records[0] ?? {}).filter(
      col => col.endsWith('10Yr') && col.trim() !== ''
    )

    const series: Record<string, [number, number][]> = {}
    speciesKeys.forEach(s => { series[s] = [] })

    const tenYrSeries: Record<string, [number, number][]> = {}
    tenYrAvgKeys.forEach(k => { tenYrSeries[k] = [] })

    for (const row of records) {
      const [year, month, day] = row['Date'].split('-').map(Number)
      const ts = Date.UTC(year, month - 1, day)
      speciesKeys.forEach(s => {
        const val = parseFloat(row[s])
        series[s].push([ts, isNaN(val) || val < 0 ? 0 : val])
      })
      tenYrAvgKeys.forEach(k => {
        const val = parseFloat(row[k])
        tenYrSeries[k].push([ts, isNaN(val) || val < 0 ? 0 : val])
      })
    }

    const tenYrAvgKeySet = new Set(tenYrAvgKeys)
    const species = speciesKeys.map(key => ({
      key,
      label: SPECIES_LABELS[key] ?? key,
      has10Yr: tenYrAvgKeySet.has(`${key}10Yr`),
    }))

    return Response.json({ series, tenYrSeries, species })
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return Response.json({ error: message }, { status: 500 })
  }
}
