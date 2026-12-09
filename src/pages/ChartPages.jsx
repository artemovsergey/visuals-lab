import React, { useEffect, useRef } from 'react';
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, Tooltip, Legend, CartesianGrid, ComposedChart,
} from 'recharts';
import { ResponsiveBar } from '@nivo/bar';
import { ResponsiveLine } from '@nivo/line';
import { ResponsivePie } from '@nivo/pie';
import { ResponsiveHeatMap } from '@nivo/heatmap';
import { scaleBand, scaleLinear, scalePoint } from '@visx/scale';
import { LinePath, AreaClosed, Bar as VisxBar } from '@visx/shape';
import { Group } from '@visx/group';
import ReactECharts from 'echarts-for-react';
import * as d3 from 'd3';
import * as Plot from '@observablehq/plot';
import {
  benchmarkData, categories, colors, heatmap, maxNs, months, scatter,
} from '../data';
import {
  Code, DataBadge, Demo, DemoGrid, Note, ProsCons, Section, ToolHeader, Verdict,
} from '../ui';

const axisStyle = { fontSize: 12, fill: '#64748b' };

function RechartsPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Recharts', tag: 'графики', summary: 'Привычные React-графики: bar, line, area, pie, radar, composed.', strong: ['быстрый старт', 'адаптивность', 'учебные дашборды'], weak: ['нестандартные формы', 'очень большие данные'] }} group={{ title: 'Графики' }} />
      <Section title="Четыре базовых графика" lead="Одна библиотека закрывает 80% учебных задач. Ниже — реальный benchmark и синтетические демо-данные для line/area.">
        <DemoGrid>
          <Demo title="Bar: стоимость типов" caption="Реальный замер .NET 10, 20 млн операций.">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={benchmarkData} margin={{ top: 16, right: 16, bottom: 8, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="type" tick={axisStyle} />
                <YAxis unit=" нс" tick={axisStyle} />
                <Tooltip />
                <Bar dataKey="ns" name="нс/оп" radius={[6, 6, 0, 0]}>
                  {benchmarkData.map((d) => <Cell key={d.type} fill={d.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Demo>
          <Demo title="Line: два ряда" caption={<DataBadge />}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={months} margin={{ top: 16, right: 16, bottom: 8, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={axisStyle} />
                <YAxis unit=" нс" tick={axisStyle} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="int" stroke={colors[0]} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="decimal" stroke={colors[3]} strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Demo>
          <Demo title="Area: накопление" caption={<DataBadge />}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={months} margin={{ top: 16, right: 16, bottom: 8, left: 0 }}>
                <defs>
                  <linearGradient id="area-int" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={colors[0]} stopOpacity={0.65} />
                    <stop offset="100%" stopColor={colors[0]} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={axisStyle} />
                <YAxis tick={axisStyle} />
                <Tooltip />
                <Area type="monotone" dataKey="int" stroke={colors[0]} fill="url(#area-int)" />
              </AreaChart>
            </ResponsiveContainer>
          </Demo>
          <Demo title="Pie: распределение времени" caption={<DataBadge />}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categories} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={3}>
                  {categories.map((d, i) => <Cell key={d.name} fill={colors[i % colors.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Demo>
        </DemoGrid>
      </Section>
      <Section title="Составной график" lead="Bar + line в одной системе координат — типичный дашборд преподавателя.">
        <Demo title="Composed: стоимость и доля" caption={<DataBadge />}>
          <ResponsiveContainer width="100%" height={330}>
            <ComposedChart data={benchmarkData} margin={{ top: 16, right: 16, bottom: 8, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="type" tick={axisStyle} />
              <YAxis yAxisId="left" unit=" нс" tick={axisStyle} />
              <YAxis yAxisId="right" orientation="right" unit="%" tick={axisStyle} />
              <Tooltip />
              <Bar yAxisId="left" dataKey="ns" name="нс/оп" fill={colors[0]} radius={[6, 6, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey={(d) => Math.round((d.ns / 20) * 100)} name="доля" stroke={colors[2]} strokeWidth={2.5} />
            </ComposedChart>
          </ResponsiveContainer>
        </Demo>
        <Note>Recharts — самый простой путь. Если нужен нестандартный график с аннотациями — Visx.</Note>
      </Section>
      <ProsCons tool={{ strong: ['быстрый старт', 'адаптивность', 'учебные дашборды'], weak: ['нестандартные формы', 'очень большие данные'] }} />
      <Verdict>Брать как основной график для курса и дашбордов. Для презентационных «красивых» графиков — Nivo, для нестандарта — Visx.</Verdict>
    </div>
  );
}

function NivoPage() {
  const lineData = [
    { id: 'int', data: months.map((m) => ({ x: m.month, y: +m.int.toFixed(2) })) },
    { id: 'decimal', data: months.map((m) => ({ x: m.month, y: +m.decimal.toFixed(2) })) },
  ];
  const heatData = ['Excalidraw', 'Mermaid', 'D2', 'React Flow'].map((tool) => ({
    id: tool,
    data: ['схемы', 'интерактив'].map((skill) => ({
      x: skill,
      y: heatmap.find((h) => h.tool === tool && h.skill === skill)?.value ?? 0,
    })),
  }));
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Nivo', tag: 'графики', summary: 'Красивые значения по умолчанию: bar, line, pie, heatmap, treemap.', strong: ['презентации', 'темы и анимации', 'много типов'], weak: ['размер бандла', 'сложнее кастомизация'] }} group={{ title: 'Графики' }} />
      <Section title="Четыре разных типа" lead="Nivo сильнее всего в «готовой красоте»: анимации, подписи и темы без дизайнера.">
        <DemoGrid>
          <Demo title="Bar с подписями" caption="Реальный benchmark.">
            <div className="nivo-box">
              <ResponsiveBar
                data={benchmarkData}
                keys={['ns']}
                indexBy="type"
                margin={{ top: 20, right: 20, bottom: 45, left: 55 }}
                padding={0.3}
                colors={({ data: d }) => d.fill}
                axisBottom={{ legend: 'тип', legendOffset: 36 }}
                axisLeft={{ legend: 'нс/оп', legendOffset: -42 }}
                labelSkipWidth={30}
                animate
              />
            </div>
          </Demo>
          <Demo title="Line: два ряда" caption={<DataBadge />}>
            <div className="nivo-box">
              <ResponsiveLine
                data={lineData}
                margin={{ top: 20, right: 20, bottom: 45, left: 55 }}
                xScale={{ type: 'point' }}
                yScale={{ type: 'linear', min: 0, max: 'auto' }}
                axisBottom={{ legend: 'месяц', legendOffset: 36 }}
                axisLeft={{ legend: 'нс/оп', legendOffset: -42 }}
                colors={[colors[0], colors[3]]}
                pointSize={7}
                useMesh
                animate
              />
            </div>
          </Demo>
          <Demo title="Pie: доли" caption={<DataBadge />}>
            <div className="nivo-box">
              <ResponsivePie
                data={categories.map((d, i) => ({ ...d, color: colors[i % colors.length] }))}
                margin={{ top: 20, right: 20, bottom: 50, left: 20 }}
                innerRadius={0.55}
                padAngle={2}
                colors={{ datum: 'data.color' }}
                arcLabelsSkipAngle={12}
                legends={[{ anchor: 'bottom', direction: 'row', translateY: 44, itemWidth: 80, itemHeight: 14 }]}
                animate
              />
            </div>
          </Demo>
          <Demo title="Heatmap: сила инструмента" caption={<DataBadge />}>
            <div className="nivo-box">
              <ResponsiveHeatMap
                data={heatData}
                margin={{ top: 20, right: 20, bottom: 45, left: 90 }}
                axisTop={null}
                axisLeft={{ tickSize: 0, tickPadding: 8 }}
                colors={{ type: 'sequential', scheme: 'blues' }}
                emptyColor="#f1f5f9"
                animate
              />
            </div>
          </Demo>
        </DemoGrid>
      </Section>
      <Note>Бандл Nivo заметно тяжелее Recharts: на страницу инструмента это нормально, на главную — нет. Поэтому страницы lazy-load.</Note>
      <ProsCons tool={{ strong: ['презентации', 'темы и анимации', 'много типов'], weak: ['размер бандла', 'сложнее кастомизация'] }} />
      <Verdict>Брать для презентаций и «красивых» страниц LMS, не для каждого графика подряд.</Verdict>
    </div>
  );
}

function VisxPage() {
  const width = 780;
  const height = 340;
  const margin = { top: 30, right: 30, bottom: 45, left: 65 };
  const x = scaleBand({ domain: benchmarkData.map((d) => d.type), range: [margin.left, width - margin.right], padding: 0.28 });
  const y = scaleLinear({ domain: [0, maxNs * 1.12], range: [height - margin.bottom, margin.top], nice: true });
  const lineData = months.map((m, i) => ({ x: i, y: m.decimal }));
  const lx = scalePoint({ domain: months.map((_, i) => i), range: [margin.left, width - margin.right] });
  const ly = scaleLinear({ domain: [0, d3.max(lineData, (d) => d.y) * 1.2], range: [height - margin.bottom, margin.top], nice: true });
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Visx', tag: 'графики', summary: 'D3-примитивы в React: полный контроль над формой и аннотациями.', strong: ['нестандартные графики', 'аннотации', 'дизайн'], weak: ['много кода', 'нет готовых «из коробки»'] }} group={{ title: 'Графики' }} />
      <Section title="График с аннотациями" lead="Здесь видно, зачем Visx: подписи, выноски и произвольная композиция — это просто SVG-элементы.">
        <Demo title="Bar + выноска" caption="Реальный benchmark; всё нарисовано вручную." tall>
          <svg viewBox={`0 0 ${width} ${height}`} className="visx-svg">
            {y.ticks(5).map((tick) => (
              <g key={tick}>
                <line x1={margin.left} x2={width - margin.right} y1={y(tick)} y2={y(tick)} stroke="#e2e8f0" />
                <text x={margin.left - 10} y={y(tick)} textAnchor="end" dominantBaseline="middle" fontSize="12" fill="#64748b">{tick}</text>
              </g>
            ))}
            {benchmarkData.map((d, i) => (
              <g key={d.type}>
                <rect x={x(d.type)} y={y(d.ns)} width={x.bandwidth()} height={height - margin.bottom - y(d.ns)} rx="7" fill={d.fill} opacity="0.92" />
                <text x={(x(d.type) || 0) + x.bandwidth() / 2} y={height - margin.bottom + 22} textAnchor="middle" fontSize="13" fill="#0f2740">{d.type}</text>
                <text x={(x(d.type) || 0) + x.bandwidth() / 2} y={y(d.ns) - 9} textAnchor="middle" fontSize="12" fontWeight="600" fill="#0f2740">{d.ns.toFixed(1)}</text>
                {i === 3 && (
                  <g>
                    <line x1={(x(d.type) || 0) + x.bandwidth() / 2} y1={y(d.ns) - 18} x2={width - 140} y2={y(d.ns) - 60} stroke="#b91c1c" strokeDasharray="4 4" />
                    <text x={width - 135} y={y(d.ns) - 64} fontSize="13" fill="#b91c1c">в 5,9× медленнее int</text>
                  </g>
                )}
              </g>
            ))}
          </svg>
        </Demo>
      </Section>
      <Section title="Area и произвольная кривая" lead="Тот же уровень контроля для временного ряда: сетка, заливка, точки и подпись.">
        <Demo title="Area с точками" caption={<DataBadge />}>
          <svg viewBox={`0 0 ${width} ${height}`} className="visx-svg">
            <defs>
              <linearGradient id="visx-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colors[3]} stopOpacity="0.55" />
                <stop offset="100%" stopColor={colors[3]} stopOpacity="0.03" />
              </linearGradient>
            </defs>
            {ly.ticks(5).map((tick) => (
              <g key={tick}>
                <line x1={margin.left} x2={width - margin.right} y1={ly(tick)} y2={ly(tick)} stroke="#e2e8f0" />
                <text x={margin.left - 10} y={ly(tick)} textAnchor="end" dominantBaseline="middle" fontSize="12" fill="#64748b">{tick}</text>
              </g>
            ))}
            <AreaClosed data={lineData} x={(d) => lx(d.x)} y={(d) => ly(d.y)} yScale={ly} fill="url(#visx-area)" stroke="none" />
            <LinePath data={lineData} x={(d) => lx(d.x)} y={(d) => ly(d.y)} stroke={colors[3]} strokeWidth="2.5" />
            {lineData.filter((_, i) => i % 2 === 0).map((d) => (
              <circle key={d.x} cx={lx(d.x)} cy={ly(d.y)} r="3.5" fill="#fff" stroke={colors[3]} strokeWidth="2" />
            ))}
            {months.filter((_, i) => i % 2 === 0).map((m, i) => (
              <text key={m.month} x={lx(i * 2)} y={height - margin.bottom + 20} textAnchor="middle" fontSize="12" fill="#64748b">{m.month}</text>
            ))}
          </svg>
        </Demo>
      </Section>
      <ProsCons tool={{ strong: ['нестандартные графики', 'аннотации', 'дизайн'], weak: ['много кода', 'нет готовых «из коробки»'] }} />
      <Verdict>Брать для одного-двух нестандартных графиков, где Recharts/Nivo не хватает. Не как основной инструмент.</Verdict>
    </div>
  );
}

function EChartsPage() {
  const barOption = {
    grid: { left: 55, right: 20, top: 35, bottom: 40 },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: benchmarkData.map((d) => d.type) },
    yAxis: { type: 'value', name: 'нс/оп' },
    series: [{
      type: 'bar',
      data: benchmarkData.map((d) => ({ value: d.ns, itemStyle: { color: d.fill, borderRadius: [6, 6, 0, 0] } })),
      label: { show: true, position: 'top', formatter: '{c} нс' },
    }],
  };
  const gaugeOption = {
    series: [{
      type: 'gauge',
      min: 0,
      max: 20,
      progress: { show: true, width: 14, itemStyle: { color: '#14b8a6' } },
      axisLine: { lineStyle: { width: 14, color: [[1, '#e2e8f0']] } },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      pointer: { show: false },
      detail: { valueAnimation: true, formatter: '{value} нс', fontSize: 24, offsetCenter: [0, '35%'], color: '#0f2740' },
      data: [{ value: 13.38, name: 'decimal' }],
      title: { offsetCenter: [0, '62%'], fontSize: 13, color: '#64748b' },
    }],
  };
  const lineOption = {
    grid: { left: 55, right: 20, top: 35, bottom: 40 },
    tooltip: { trigger: 'axis' },
    legend: { data: ['int', 'decimal'], top: 0 },
    xAxis: { type: 'category', data: months.map((m) => m.month), boundaryGap: false },
    yAxis: { type: 'value', name: 'нс/оп' },
    series: [
      { name: 'int', type: 'line', smooth: true, data: months.map((m) => +m.int.toFixed(2)), areaStyle: { opacity: 0.12 }, lineStyle: { width: 3 }, itemStyle: { color: colors[0] } },
      { name: 'decimal', type: 'line', smooth: true, data: months.map((m) => +m.decimal.toFixed(2)), lineStyle: { width: 3 }, itemStyle: { color: colors[3] } },
    ],
  };
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'ECharts', tag: 'графики', summary: 'Canvas-графики: graph, gauge, candlestick, карты и большие наборы.', strong: ['много данных', 'зум и подсказки', 'экзотические типы'], weak: ['тяжёлый рантайм', 'императивные опции'] }} group={{ title: 'Графики' }} />
      <Section title="Три разных типа" lead="ECharts хорош там, где нужен необычный тип графика или очень много точек.">
        <DemoGrid>
          <Demo title="Bar с подписями" caption="Реальный benchmark.">
            <ReactECharts style={{ height: 320 }} option={barOption} />
          </Demo>
          <Demo title="Gauge: одна метрика" caption={<DataBadge>значение decimal</DataBadge>}>
            <ReactECharts style={{ height: 320 }} option={gaugeOption} />
          </Demo>
        </DemoGrid>
        <Demo title="Line с зумом" caption={<DataBadge />}>
          <ReactECharts style={{ height: 330 }} option={{ ...lineOption, dataZoom: [{ type: 'inside' }, { type: 'slider', height: 18, bottom: 8 }] }} />
        </Demo>
      </Section>
      <Note>Опции ECharts — это большой JSON. Мощно, но код труднее типизировать и ревьюить, чем React-компоненты Recharts.</Note>
      <ProsCons tool={{ strong: ['много данных', 'зум и подсказки', 'экзотические типы'], weak: ['тяжёлый рантайм', 'императивные опции'] }} />
      <Verdict>Брать точечно: gauge, candlestick, карты, большие данные. Не как основной график курса.</Verdict>
    </div>
  );
}

function ForceGraph() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const width = 780;
    const height = 340;
    const nodes = [
      { id: 'int', group: 1 }, { id: 'long', group: 1 }, { id: 'double', group: 2 },
      { id: 'decimal', group: 3 }, { id: 'byte', group: 1 }, { id: 'string', group: 2 },
    ];
    const links = [
      { source: 'int', target: 'long' }, { source: 'long', target: 'double' },
      { source: 'double', target: 'decimal' }, { source: 'int', target: 'byte' },
      { source: 'double', target: 'string' },
    ];
    el.innerHTML = '';
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${width} ${height}`).attr('width', '100%');
    const link = svg.append('g').selectAll('line').data(links).join('line').attr('stroke', '#cbd5e1').attr('stroke-width', 2);
    const node = svg.append('g').selectAll('g').data(nodes).join('g');
    node.append('circle').attr('r', 36).attr('fill', (d) => colors[d.group]).attr('stroke', '#fff').attr('stroke-width', 3);
    node.append('text').text((d) => d.id).attr('text-anchor', 'middle').attr('dy', 4).attr('font-size', 13).attr('fill', '#fff').attr('font-weight', 600);
    const sim = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id((d) => d.id).distance(110))
      .force('charge', d3.forceManyBody().strength(-280))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .on('tick', () => {
        link.attr('x1', (d) => d.source.x).attr('y1', (d) => d.source.y).attr('x2', (d) => d.target.x).attr('y2', (d) => d.target.y);
        node.attr('transform', (d) => `translate(${d.x},${d.y})`);
      });
    const drag = d3.drag()
      .on('start', (event, d) => { if (!event.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
      .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
      .on('end', (event, d) => { if (!event.active) sim.alphaTarget(0); d.fx = null; d.fy = null; });
    node.call(drag);
    return () => { sim.stop(); el.innerHTML = ''; };
  }, []);
  return <div ref={ref} />;
}

function D3Demo() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const width = 780;
    const height = 320;
    const margin = { top: 25, right: 20, bottom: 40, left: 55 };
    el.innerHTML = '';
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${width} ${height}`).attr('width', '100%');
    const x = d3.scaleBand().domain(benchmarkData.map((d) => d.type)).range([margin.left, width - margin.right]).padding(0.25);
    const y = d3.scaleLinear().domain([0, maxNs]).nice().range([height - margin.bottom, margin.top]);
    svg.append('g').attr('transform', `translate(0,${height - margin.bottom})`).call(d3.axisBottom(x));
    svg.append('g').attr('transform', `translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(5));
    const bars = svg.append('g').selectAll('rect').data(benchmarkData).enter().append('rect')
      .attr('x', (d) => x(d.type)).attr('width', x.bandwidth()).attr('rx', 7)
      .attr('fill', (d) => d.fill).attr('y', y(0)).attr('height', 0);
    const started = performance.now();
    d3.timer(() => {
      const elapsed = performance.now() - started;
      bars
        .attr('y', (d, i) => {
          const t = Math.max(0, Math.min(1, (elapsed - i * 110) / 700));
          return y(0) + (y(d.ns) - y(0)) * (1 - Math.pow(1 - t, 3));
        })
        .attr('height', (d, i) => {
          const t = Math.max(0, Math.min(1, (elapsed - i * 110) / 700));
          return (height - margin.bottom - y(d.ns)) * t;
        });
      if (elapsed > 1300) return true;
    });
    return () => { el.innerHTML = ''; };
  }, []);
  return <div ref={ref} />;
}

function D3Page() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'D3', tag: 'графики', summary: 'Полный контроль: force-граф, переходы, оси, шкалы, SVG.', strong: ['кастом', 'анимация данных', 'научные графики'], weak: ['порог входа', 'ручная работа'] }} group={{ title: 'Графики' }} />
      <Section title="Force-граф" lead="Узлы можно тянуть мышью: это уже не бар-чарт, а модель связей.">
        <Demo title="Связи типов" caption="D3 сам считает физику и раскладку." tall>
          <ForceGraph />
        </Demo>
      </Section>
      <Section title="Анимация данных" lead="Переходы — родная возможность D3: значения выезжают из нуля с задержкой.">
        <Demo title="Bar с transition" caption="Реальный benchmark.">
          <D3Demo />
        </Demo>
      </Section>
      <Code label="Ключевая идея">{`d3.selectAll('rect')
  .data(data)
  .join('rect')
  .transition()
  .duration(900)
  .attr('y', d => y(d.value));`}</Code>
      <ProsCons tool={{ strong: ['кастом', 'анимация данных', 'научные графики'], weak: ['порог входа', 'ручная работа'] }} />
      <Verdict>Брать для нестандартных научных визуализаций и force-графов. Для типовых графиков дешевле Recharts.</Verdict>
    </div>
  );
}

function PlotPage() {
  const scatterRef = useRef(null);
  const barRef = useRef(null);
  useEffect(() => {
    if (!scatterRef.current) return;
    scatterRef.current.innerHTML = '';
    const chart = Plot.plot({
      width: 780,
      height: 320,
      marginLeft: 55,
      color: { legend: true },
      marks: [
        Plot.dot(scatter, { x: 'hours', y: 'errors', fill: 'group', r: 5, tip: true }),
        Plot.linearRegressionY(scatter, { x: 'hours', y: 'errors', stroke: '#0f766e' }),
        Plot.ruleY([0]),
      ],
    });
    scatterRef.current.append(chart);
    return () => { scatterRef.current?.replaceChildren(); };
  }, []);
  useEffect(() => {
    if (!barRef.current) return;
    barRef.current.innerHTML = '';
    const chart = Plot.plot({
      width: 780,
      height: 300,
      marginLeft: 55,
      x: { label: 'тип' },
      y: { label: 'нс/оп', grid: true },
      marks: [
        Plot.barY(benchmarkData, { x: 'type', y: 'ns', fill: 'fill', rx: 6 }),
        Plot.text(benchmarkData, { x: 'type', y: 'ns', text: (d) => d.ns.toFixed(1), dy: -8 }),
        Plot.ruleY([0]),
      ],
    });
    barRef.current.append(chart);
    return () => { barRef.current?.replaceChildren(); };
  }, []);
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Observable Plot', tag: 'графики', summary: 'Исследовательские графики одной строкой: facets, regression, marks.', strong: ['анализ данных', 'фасеты', 'быстрые гипотезы'], weak: ['продуктовый UI', 'тонкая настройка'] }} group={{ title: 'Графики' }} />
      <Section title="Регрессия и точки" lead="Plot создан для анализа: минимум кода, сразу видно связь и выбросы.">
        <Demo title="Связь часов и ошибок" caption={<DataBadge />} tall>
          <div ref={scatterRef} />
        </Demo>
      </Section>
      <Section title="Тот же benchmark" lead="Bar с подписями — три marks и ruleY.">
        <Demo title="Bar" caption="Реальный замер.">
          <div ref={barRef} />
        </Demo>
      </Section>
      <Code label="Весь график">{`Plot.plot({
  marks: [
    Plot.barY(data, { x: 'type', y: 'ns', fill: 'fill' }),
    Plot.text(data, { x: 'type', y: 'ns', text: 'ns' }),
  ],
})`}</Code>
      <ProsCons tool={{ strong: ['анализ данных', 'фасеты', 'быстрые гипотезы'], weak: ['продуктовый UI', 'тонкая настройка'] }} />
      <Verdict>Брать для исследования данных и быстрых черновиков. В студенческий интерфейс — только если нужен именно анализ.</Verdict>
    </div>
  );
}

export { RechartsPage, NivoPage, VisxPage, EChartsPage, D3Page, PlotPage };
