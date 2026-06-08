"use client";

import { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const COLOR_MAP: Record<string, string> = {
  Chin:   '#2a7ab5',
  Stlhd:  '#e06c00',
  WStlhd: '#c0392b',
  Sock:   '#8e44ad',
  Coho:   '#27ae60',
  Shad:   '#95a5a6',
};
const FALLBACK_COLORS = ['#3498db', '#e67e22', '#e74c3c', '#9b59b6', '#2ecc71', '#bdc3c7'];

type SpeciesMeta = { key: string; label: string; has10Yr: boolean };

export default function VisualAdultDailyAllBON2025() {
  const [series, setSeries] = useState<Record<string, [number, number][]>>({});
  const [tenYrSeries, setTenYrSeries] = useState<Record<string, [number, number][]>>({});
  const [speciesList, setSpeciesList] = useState<SpeciesMeta[]>([]);
  const [selected, setSelected] = useState<string>('');
  const [show10Yr, setShow10Yr] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/adult-daily')
      .then(r => r.json())
      .then((data: { series: Record<string, [number, number][]>; tenYrSeries: Record<string, [number, number][]>; species: SpeciesMeta[] }) => {
        setSeries(data.series);
        setTenYrSeries(data.tenYrSeries);
        setSpeciesList(data.species);
        setSelected(data.species[0]?.key ?? '');
        setLoading(false);
      });
  }, []);

  const activeMeta = speciesList.find(s => s.key === selected);
  const activeColor = selected
    ? (COLOR_MAP[selected] ?? FALLBACK_COLORS[speciesList.findIndex(s => s.key === selected) % FALLBACK_COLORS.length])
    : '#2a7ab5';

  const chartSeries: Highcharts.SeriesOptionsType[] = [];
  if (activeMeta && series[selected]?.length) {
    chartSeries.push({
      type: 'line' as const,
      name: activeMeta.label,
      data: series[selected],
      color: activeColor,
      marker: { enabled: false },
    });
  }
  if (show10Yr && activeMeta?.has10Yr && tenYrSeries[`${selected}10Yr`]?.length) {
    chartSeries.push({
      type: 'line' as const,
      name: `${activeMeta.label} 10-Yr Avg`,
      data: tenYrSeries[`${selected}10Yr`],
      color: activeColor,
      dashStyle: 'ShortDot',
      opacity: 0.5,
      marker: { enabled: false },
    });
  }

  const options: Highcharts.Options = {
    title: { text: 'Adult Passage — Bonneville Dam 2025' },
    subtitle: {
      text: 'Adult Passage',
      style: { fontWeight: 'bold', fontFamily: 'Open Sans' },
    },
    xAxis: { type: 'datetime', title: { text: null } },
    yAxis: {
      title: {
        text: 'Adult Passage (fish/day)',
        style: { fontWeight: 'bold', fontFamily: 'Open Sans' },
      },
      min: 0,
    },
    tooltip: { xDateFormat: '%b %e', valueSuffix: ' fish', shared: true },
    legend: { enabled: true },
    series: chartSeries,
    credits: { enabled: false },
  };

  return (
    <div className="flex gap-6 items-start">
      {/* Chart */}
      {loading ? (
        <div className="flex items-center justify-center w-full max-w-[800px] h-[400px] text-slate-400 text-sm">
          Loading…
        </div>
      ) : (
        <div style={{ width: '100%', maxWidth: '800px' }}>
          <HighchartsReact highcharts={Highcharts} options={options} immutable={true} />
        </div>
      )}

      {/* Species dropdown + 10yr toggle */}
      <div className="flex flex-col gap-3 pt-1 flex-shrink-0">
        <div className="flex flex-col gap-1">
          <label htmlFor="species-select" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
            Species
          </label>
          <select
            id="species-select"
            value={selected}
            onChange={e => setSelected(e.target.value)}
            className="border border-slate-300 rounded px-2 py-1.5 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#2a7ab5] focus:border-transparent"
          >
            {speciesList.map(s => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>
        </div>

        <label className={`flex items-center gap-2 text-sm select-none ${activeMeta?.has10Yr ? 'text-slate-700 cursor-pointer' : 'text-slate-400 cursor-not-allowed'}`}>
          <input
            type="checkbox"
            checked={show10Yr}
            disabled={!activeMeta?.has10Yr}
            onChange={e => setShow10Yr(e.target.checked)}
            className="w-4 h-4 rounded accent-[#2a7ab5] disabled:opacity-40"
          />
          Show 10-yr avg
        </label>
      </div>
    </div>
  );
}
