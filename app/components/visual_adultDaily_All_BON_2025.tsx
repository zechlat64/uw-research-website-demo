"use client";

import { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const SPECIES = [
  { key: 'Chin',   label: 'Chinook',        color: '#2a7ab5' },
  { key: 'Stlhd',  label: 'Steelhead',      color: '#e06c00' },
  { key: 'WStlhd', label: 'Wild Steelhead', color: '#c0392b' },
  { key: 'Sock',   label: 'Sockeye',        color: '#8e44ad' },
  { key: 'Coho',   label: 'Coho',           color: '#27ae60' },
  { key: 'Shad',   label: 'Shad',           color: '#95a5a6' },
];

export default function VisualAdultDailyAllBON2025() {
  const [allData, setAllData] = useState<Record<string, [number, number][]>>({});
  const [selected, setSelected] = useState<string>('Chin');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/adult-daily')
      .then(r => r.json())
      .then((data: Record<string, [number, number][]>) => {
        setAllData(data);
        setLoading(false);
      });
  }, []);

  const activeSeries = SPECIES.find(s => s.key === selected)!;
  const chartSeries: Highcharts.SeriesOptionsType[] = allData[selected]?.length
    ? [{
        type: 'line' as const,
        name: activeSeries.label,
        data: allData[selected],
        color: activeSeries.color,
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
    <div>
      {/* Species toggle pills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {SPECIES.map(s => (
          <button
            key={s.key}
            onClick={() => setSelected(s.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              selected === s.key
                ? 'border-transparent text-white'
                : 'bg-white text-slate-500 border-slate-300 hover:border-slate-400'
            }`}
            style={selected === s.key ? { backgroundColor: s.color, borderColor: s.color } : {}}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: selected === s.key ? 'rgba(255,255,255,0.7)' : s.color }}
            />
            {s.label}
          </button>
        ))}
      </div>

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
    </div>
  );
}
