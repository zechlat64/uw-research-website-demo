import fs from 'fs'
import path from 'path'
import { parse } from 'csv-parse/sync'

const SPECIES = ['Chin', 'Stlhd', 'WStlhd', 'Sock', 'Coho', 'Shad']

export async function GET() {
  try {
    const csvText = fs.readFileSync(
      path.join(process.cwd(), 'data', 'adultDaily_All_BON_2025.csv'),
      'utf8'
    )

    const records: Record<string, string>[] = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
      relax_column_count: true,
    })

    const result: Record<string, [number, number][]> = {}
    SPECIES.forEach(s => { result[s] = [] })

    for (const row of records) {
      const [year, month, day] = row['Date'].split('-').map(Number)
      const ts = Date.UTC(year, month - 1, day)
      SPECIES.forEach(s => {
        const val = parseFloat(row[s])
        result[s].push([ts, isNaN(val) || val < 0 ? 0 : val])
      })
    }

    return Response.json(result)
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err)
    return Response.json({ error: message }, { status: 500 })
  }
}
