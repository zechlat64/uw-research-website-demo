"use client";

import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const MyChart = () => {
  // Define your chart configuration options
  const options: Highcharts.Options = {
    title: {
      text: 'My First Next.js Chart'
    },
    xAxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May']
    },
    series: [
      {
        type: 'line',
        name: 'Monthly Sales',
        data: [29.9, 71.5, 106.4, 129.2, 144.0]
      }
    ],
    credits: {
      enabled: false // Hides the highcharts.com logo link
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
      <HighchartsReact
        highcharts={Highcharts}
        options={options}
      />
    </div>
  );
};

export default MyChart;