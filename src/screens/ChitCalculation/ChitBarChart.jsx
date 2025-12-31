import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { BarChart, Grid, YAxis, XAxis } from 'react-native-svg-charts';
import { Text as SvgText } from 'react-native-svg';

const ChitBarChart = ({ data }) => {
  const [barData, setBarData] = useState([
    { value: 0, svg: { fill: '#4CAF50' } },
    { value: 0, svg: { fill: '#FBC02D' } },
    { value: 0, svg: { fill: '#E53935' } },
  ]);

  const labels = ['Chit Amount', 'Current Chit', 'Difference'];

  useEffect(() => {
    if (data) {
      const chitAmount = Number(data?.chitAmount) || 0;
      const currentChit = Number(data?.currentChitAmount) || 0;
      const difference = Number(data?.difference) || 0;

      setBarData([
        { value: chitAmount, svg: { fill: '#4CAF50' } },
        { value: currentChit, svg: { fill: '#FBC02D' } },
        { value: difference, svg: { fill: '#E53935' } },
      ]);
    }
  }, [data]);

  const valuesOnly = barData.map(item => item.value);
  const yMin = Math.min(...valuesOnly, 0);
  const yMax = Math.max(...valuesOnly, data?.totalAmount || 0);

  const Labels = ({ x, y, bandwidth, data }) =>
    data.map((item, index) => (
      <SvgText
        key={index}
        x={x(index) + bandwidth / 2}
        y={item.value < 0 ? y(item.value) + 20 : y(item.value) - 10}
        fontSize={12}
        fill="black"
        alignmentBaseline="middle"
        textAnchor="middle"
      >
        {item.value.toLocaleString()}
      </SvgText>
    ));

  return (
    <View style={{ height: 350, paddingBottom: 20, paddingLeft: 10, paddingRight: 10 }}>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        {/* Y-Axis */}
        <YAxis
          data={valuesOnly}
          contentInset={{ top: 30, bottom: 30 }}
          svg={{ fontSize: 12, fill: 'gray' }}
          numberOfTicks={6}
          min={yMin}
          max={yMax}
          formatLabel={value => (value === 0 ? '' : `${value}`)}
        />

        {/* Bar Chart */}
        <View style={{ flex: 1, marginLeft: 10 }}>
          <BarChart
            style={{ flex: 1 }}
            data={barData}
            yAccessor={({ item }) => item.value}
            contentInset={{ top: 30, bottom: 0 }}
            spacingInner={0.5}
            yMin={yMin}
            yMax={yMax}
          >
            <Grid direction={Grid.Direction.HORIZONTAL} />
            <Labels data={barData} />
          </BarChart>

          {/* X-Axis */}
          <XAxis
            style={{ marginTop: 10 }}
            data={barData}
            formatLabel={(value, index) => labels[index]}
            contentInset={{ left: 35, right: 35 }}
            svg={{ fontSize: 12, fill: 'black' }}
          />
        </View>
      </View>
    </View>
  );
};

export default ChitBarChart;
