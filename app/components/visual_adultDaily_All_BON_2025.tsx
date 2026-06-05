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

type SpeciesMeta = { key: string; label: string };

export default function VisualAdultDailyAllBON2025() {
  const [series, setSeries] = useState<Record<string, [number, number][]>>({});
  const [speciesList, setSpeciesList] = useState<SpeciesMeta[]>([]);
  const [selected, setSelected] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/adult-daily')
      .then(r => r.json())
      .then((data: { series: Record<string, [number, number][]>; species: SpeciesMeta[] }) => {
        setSeries(data.series);
        setSpeciesList(data.species);
        setSelected(data.species[0]?.key ?? '');
        setLoading(false);
      });
  }, []);

  const activeMeta = speciesList.find(s => s.key === selected);
  const activeColor = selected
    ? (COLOR_MAP[selected] ?? FALLBACK_COLORS[speciesList.findIndex(s => s.key === selected) % FALLBACK_COLORS.length])
    : '#2a7ab5';
  const chartSeries: Highcharts.SeriesOptionsType[] = activeMeta && series[selected]?.length
    ? [{
        type: 'line' as const,
        name: activeMeta.label,
        data: series[selected],
        color: activeColor,
        marker: { enabled: false },
      }]
    : [];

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

      {/* Species dropdown */}
      <div className="flex flex-col gap-1 pt-1 flex-shrink-0">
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
    </div>
  );
}
