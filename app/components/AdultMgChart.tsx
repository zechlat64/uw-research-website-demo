"use client";

import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

interface Props {
  data: [number, number][];
}

const AdultMgChart = ({ data }: Props) => {
  const options: Highcharts.Options = {
    title: {
      text: 'Chinook Adult Passage — Bonneville Dam 2025'
    },
    subtitle: {
      text: 'Adult Passage',
      style: {
        fontWeight: 'bold',
        fontFamily: 'Open Sans'
      }
    },
    xAxis: {
      type: 'datetime',
      title: { text: null },
    },
    yAxis: {
      title: { 
            text: 'Adult Passage (fish/day)', 
            style: {
                fontWeight: 'bold',
                fontFamily: 'Open Sans'
            }
        },
      min: 0
    },
    tooltip: {
      xDateFormat: '%b %e',
      valueSuffix: ' fish',
    },
    series: [
      {
        type: 'line',
        name: 'Chinook',
        data,
        marker: { enabled: false },
        color: '#2a7ab5',
      },
    ],
    credits: { enabled: false },
  };

  return (
    <div style={{ width: '100%', maxWidth: '800px' }}>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default AdultMgChart;
