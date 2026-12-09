import React, { useEffect, useRef } from 'react';
import benchmark from '../data/benchmark.json';
import {
  ReactFlow, Background, Controls, Handle, Position,
  useNodesState, useEdgesState, addEdge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Tldraw, toRichText } from 'tldraw';
import 'tldraw/tldraw.css';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell,
} from 'recharts';
import { ResponsiveBar } from '@nivo/bar';
import { scaleBand, scaleLinear } from '@visx/scale';
import ReactECharts from 'echarts-for-react';
import * as d3 from 'd3';
import * as Plot from '@observablehq/plot';
import { motion } from 'motion/react';
import gsap from 'gsap';
import * as LottieNS from 'lottie-react';
const LottiePlayer = LottieNS.default?.default || LottieNS.default;
import lottieBars from './lottie-bars.json';
import { useRive } from '@rive-app/react-canvas';
import { Canvas } from '@react-three/fiber';
import { Application, Graphics } from 'pixi.js';
import { Stage, Layer, Rect, Text as KonvaText } from 'react-konva';

const colors = ['#14b8a6', '#0ea5e9', '#f59e0b', '#ef4444'];
const data = benchmark.results.map((row, i) => ({ ...row, fill: colors[i] }));
const maxNs = Math.max(...data.map((d) => d.ns));

function Bars({ animated = false }) {
  return (
    <div className="bars">
      {data.map((d, i) => (
        <div className="bar-row" key={d.type}>
          <span className="mono">{d.type}</span>
          <div className="bar-track">
            {animated ? (
              <motion.div
                className="bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${(d.ns / maxNs) * 100}%` }}
                transition={{ duration: 0.9, delay: i * 0.12 }}
              />
            ) : (
              <div className="bar-fill" style={{ width: `${(d.ns / maxNs) * 100}%`, background: d.fill }} />
            )}
          </div>
          <span className="mono small">{d.ns.toFixed(1)} нс</span>
        </div>
      ))}
    </div>
  );
}

function TypeNode({ data }) {
  return (
    <div style={{
      background: '#fff', border: '2px solid #14b8a6', borderRadius: 12,
      padding: '12px 18px', minWidth: 130, textAlign: 'center',
    }}>
      <Handle type="target" position={Position.Left} />
      <b className="mono">{data.label}</b>
      <div className="small">{data.detail}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ReactFlowDemo() {
  const initialNodes = [
    { id: 'int', type: 'type', position: { x: 20, y: 130 }, data: { label: 'int', detail: '2,3 нс' } },
    { id: 'long', type: 'type', position: { x: 250, y: 30 }, data: { label: 'long', detail: '2,2 нс' } },
    { id: 'double', type: 'type', position: { x: 500, y: 130 }, data: { label: 'double', detail: '2,8 нс' } },
    { id: 'decimal', type: 'type', position: { x: 750, y: 30 }, data: { label: 'decimal', detail: '13,4 нс' } },
  ];
  const initialEdges = [
    { id: 'a', source: 'int', target: 'long', label: 'точнее диапазон', animated: true },
    { id: 'b', source: 'long', target: 'double', label: 'дробные', animated: true },
    { id: 'c', source: 'double', target: 'decimal', label: 'деньги', animated: true },
  ];
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  return (
    <div className="flow-wrap">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={{ type: TypeNode }}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={(p) => setEdges((e) => addEdge(p, e))}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

function TldrawDemo() {
  const onMount = (editor) => {
    if (editor.getCurrentPageShapes().length > 0) return;
    const colors = ['light-green', 'light-blue', 'orange', 'red'];
    const height = [70, 68, 80, 220];
    const shapes = data.map((d, i) => ({
      type: 'geo',
      x: 80 + i * 210,
      y: 300 - height[i],
      props: {
        geo: 'rectangle',
        w: 160,
        h: height[i],
        color: colors[i],
        fill: 'solid',
        dash: 'draw',
        richText: toRichText(`${d.type}\n${d.ns.toFixed(1)} нс`),
        labelColor: 'black',
        align: 'middle',
        verticalAlign: 'middle',
        font: 'draw',
      },
    }));
    editor.createShapes(shapes);
    editor.zoomToFit({ animation: { duration: 0 } });
  };
  return (
    <div className="tldraw-wrap">
      <Tldraw persistenceKey="visual-lab" onMount={onMount} />
    </div>
  );
}

function RechartsDemo() {
  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={data} margin={{ top: 20, right: 16, bottom: 8, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="type" />
        <YAxis unit=" нс" />
        <Tooltip />
        <Bar dataKey="ns" name="на операцию" radius={[6, 6, 0, 0]}>
          {data.map((d) => <Cell key={d.type} fill={d.fill} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function NivoDemo() {
  return (
    <div style={{ height: 360 }}>
      <ResponsiveBar
        data={data}
        keys={['ns']}
        indexBy="type"
        margin={{ top: 20, right: 20, bottom: 40, left: 60 }}
        padding={0.3}
        colors={({ data: d }) => d.fill}
        axisBottom={{ legend: 'тип', legendOffset: 32 }}
        axisLeft={{ legend: 'нс/оп', legendOffset: -44 }}
        animate
        enableLabel={false}
      />
    </div>
  );
}

function VisxDemo() {
  const width = 760, height = 320, margin = { top: 20, right: 20, bottom: 40, left: 60 };
  const x = scaleBand({ domain: data.map((d) => d.type), range: [margin.left, width - margin.right], padding: 0.25 });
  const y = scaleLinear({ domain: [0, maxNs], range: [height - margin.bottom, margin.top], nice: true });
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto' }}>
      {y.ticks(5).map((tick) => (
        <g key={tick}>
          <line x1={margin.left} x2={width - margin.right} y1={y(tick)} y2={y(tick)} stroke="#e2e8f0" />
          <text x={margin.left - 10} y={y(tick)} textAnchor="end" dominantBaseline="middle" fontSize="12" fill="#64748b">{tick}</text>
        </g>
      ))}
      {data.map((d) => (
        <g key={d.type}>
          <rect x={x(d.type)} y={y(d.ns)} width={x.bandwidth()} height={height - margin.bottom - y(d.ns)} rx="6" fill={d.fill} />
          <text x={(x(d.type) || 0) + x.bandwidth() / 2} y={height - margin.bottom + 20} textAnchor="middle" fontSize="13" fill="#0f2740">{d.type}</text>
          <text x={(x(d.type) || 0) + x.bandwidth() / 2} y={y(d.ns) - 7} textAnchor="middle" fontSize="12" fill="#0f2740">{d.ns.toFixed(1)}</text>
        </g>
      ))}
    </svg>
  );
}

function EChartsDemo() {
  return (
    <ReactECharts
      style={{ height: 340 }}
      option={{
        grid: { left: 50, right: 20, top: 30, bottom: 40 },
        tooltip: {},
        xAxis: { type: 'category', data: data.map((d) => d.type) },
        yAxis: { type: 'value', name: 'нс/оп' },
        series: [{
          type: 'bar',
          data: data.map((d) => ({ value: d.ns, itemStyle: { color: d.fill } })),
          label: { show: true, position: 'top', formatter: '{c} нс' },
        }],
      }}
    />
  );
}

function D3Demo() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = '';
    const width = 760, height = 320, margin = { top: 20, right: 20, bottom: 40, left: 60 };
    const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${width} ${height}`).attr('width', '100%');
    const x = d3.scaleBand().domain(data.map((d) => d.type)).range([margin.left, width - margin.right]).padding(0.25);
    const y = d3.scaleLinear().domain([0, maxNs]).nice().range([height - margin.bottom, margin.top]);
    svg.append('g').attr('transform', `translate(0,${height - margin.bottom})`).call(d3.axisBottom(x));
    svg.append('g').attr('transform', `translate(${margin.left},0)`).call(d3.axisLeft(y).ticks(5));
    svg.selectAll('rect').data(data).join('rect')
      .attr('x', (d) => x(d.type)).attr('y', (d) => y(d.ns))
      .attr('width', x.bandwidth()).attr('height', (d) => height - margin.bottom - y(d.ns))
      .attr('rx', 6).attr('fill', (d) => d.fill);
  }, []);
  return <div ref={ref} />;
}

function PlotDemo() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = '';
    const chart = Plot.plot({
      width: 760,
      height: 320,
      marginLeft: 60,
      x: { label: 'тип' },
      y: { label: 'нс/оп', grid: true },
      marks: [
        Plot.barY(data, { x: 'type', y: 'ns', fill: 'fill', rx: 6 }),
        Plot.text(data, { x: 'type', y: 'ns', text: (d) => d.ns.toFixed(1), dy: -8 }),
        Plot.ruleY([0]),
      ],
    });
    ref.current.append(chart);
  }, []);
  return <div ref={ref} />;
}

function MotionDemo() {
  return <Bars animated />;
}

function GsapDemo() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const fills = ref.current.querySelectorAll('.bar-fill');
    gsap.fromTo(fills, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' });
  }, []);
  return <div ref={ref}><Bars /></div>;
}

function LottieDemo() {
  return (
    <div style={{ padding: 16 }}>
      <LottiePlayer animationData={lottieBars} loop autoplay style={{ height: 280 }} />
      <div className="small">Lottie: те же четыре значения, но анимация задана JSON-файлом.</div>
    </div>
  );
}

function RiveDemo() {
  const { RiveComponent } = useRive({
    src: 'https://cdn.rive.app/animations/vehicles.riv',
    autoplay: true,
  });
  return (
    <div style={{ padding: 16 }}>
      {RiveComponent ? <RiveComponent style={{ width: '100%', height: 280 }} /> : <div className="small">Rive не загрузился</div>}
      <div className="small">Rive: интерактивный пример; для курса нужен свой .riv-файл.</div>
    </div>
  );
}

function R3FDemo() {
  return (
    <div style={{ height: 360, background: '#0f172a' }}>
      <Canvas camera={{ position: [0, 3, 9], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 8, 5]} intensity={1.4} />
        {data.map((d, i) => {
          const h = Math.max(0.35, (d.ns / maxNs) * 3.2);
          return (
            <mesh key={d.type} position={[(i - 1.5) * 1.8, h / 2 - 1.5, 0]}>
              <boxGeometry args={[1.1, h, 1.1]} />
              <meshStandardMaterial color={d.fill} />
            </mesh>
          );
        })}
      </Canvas>
    </div>
  );
}

function PixiDemo() {
  const ref = useRef(null);
  useEffect(() => {
    let app;
    let disposed = false;
    (async () => {
      app = new Application();
      await app.init({ background: '#0f172a', resizeTo: ref.current, antialias: true });
      if (disposed) { app.destroy(); return; }
      ref.current.appendChild(app.canvas);
      data.forEach((d, i) => {
        const g = new Graphics();
        const h = (d.ns / maxNs) * 200;
        g.roundRect(18 + i * 78, 280 - h, 60, h, 7).fill(d.fill);
        app.stage.addChild(g);
      });
    })();
    return () => { disposed = true; if (app) app.destroy(true); };
  }, []);
  return <div ref={ref} style={{ height: 340 }} />;
}

function KonvaDemo() {
  return (
    <Stage width={330} height={340}>
      <Layer>
        {data.map((d, i) => {
          const h = (d.ns / maxNs) * 220;
          return (
            <React.Fragment key={d.type}>
              <Rect x={18 + i * 78} y={280 - h} width={60} height={h} fill={d.fill} cornerRadius={7} />
              <KonvaText x={18 + i * 78} y={292} width={60} align="center" text={d.type} fontSize={10} fill="#0f2740" />
              <KonvaText x={18 + i * 78} y={280 - h - 18} width={60} align="center" text={`${d.ns.toFixed(1)}`} fontSize={10} fill="#0f2740" />
            </React.Fragment>
          );
        })}
      </Layer>
    </Stage>
  );
}

function StaticImage({ src, alt }) {
  return <img className="static-img" src={src} alt={alt} />;
}

function Card({ title, tag, text, note, children, wide }) {
  return (
    <article className={`card${wide ? ' wide' : ''}`}>
      <span className="tag">{tag}</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="demo">{children}</div>
      {note && <div className="note">{note}</div>}
    </article>
  );
}

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <h1>Visual Lab: один материал — 21 инструмент</h1>
        <p>
          Одна и та же тема «Стоимость типов int, long, double, decimal» и реальные
          замеры 20 млн операций. Сравнивайте не картинки, а поведение, читаемость и
          стоимость поддержки.
        </p>
        <div className="meta">Замер: .NET 10, Release, 20 000 000 операций; данные в data/benchmark.json</div>
      </header>

      <nav className="toc">
        <a href="#static">Статические схемы</a>
        <a href="#charts">Графики</a>
        <a href="#animation">Анимации</a>
        <a href="#canvas">Canvas и 3D</a>
        <a href="#video">Видео</a>
        <a href="#summary">Итог</a>
      </nav>

      <h2>Материал</h2>
      <div className="card">
        <div className="kv">
          <b>Тема</b><span>Почему decimal медленнее int и когда это не важно</span>
          <b>Данные</b><span className="mono">int 2.3 · long 2.2 · double 2.8 · decimal 13.4 нс/оп</span>
          <b>Тезис</b><span>Тип — это не только диапазон, но и цена операции.</span>
          <b>Вывод</b><span>Деньги — decimal; счётчики и измерения — int/long/double.</span>
        </div>
      </div>

      <h2 id="static">Статические схемы</h2>
      <p className="lead">Для книги и слайда: исходник должен быть текстовым или редактируемым, а не скриншотом.</p>
      <div className="grid static-grid">
        <Card tag="Excalidraw" title="Рукописная схема" text="Свободная доска, быстрые концепты, стрелки от руки." note="Плюс: правится в браузере и MCP. Минус: для точных архитектурных схем ручная работа.">
          <StaticImage src="./static/excalidraw.png" alt="Схема типов в Excalidraw" />
        </Card>
        <Card tag="Mermaid" title="Схема из текста" text="Живёт в Markdown, быстро меняется, хорошо для документации." note="Плюс: diff и ревью. Минус: ограниченная типографика.">
          <StaticImage src="./static/mermaid.png" alt="Схема типов в Mermaid" />
        </Card>
        <Card tag="D2" title="Декларативная схема" text="Современный синтаксис и аккуратный авто-layout." note="Плюс: красивее Mermaid по умолчанию. Минус: отдельный CLI.">
          <StaticImage src="./static/d2.svg" alt="Схема типов в D2" />
        </Card>
        <Card tag="tldraw" title="Интерактивная доска" text="React-канвас для свободной работы студента." note="Плюс: можно дать студенту. Минус: это редактор, а не генератор готовой схемы." wide>
          <TldrawDemo />
        </Card>
      </div>

      <h2 id="charts">Графики</h2>
      <p className="lead">Одни и те же реальные замеры в шести библиотеках. Смотрите не только на внешний вид, но и на размер бандла и сложность кода.</p>
      <div className="grid">
        <Card tag="Recharts" title="Быстрый старт" text="Самый привычный React-график: минимум кода, хорошие значения по умолчанию." note="Хорош для дашбордов и учебных материалов.">
          <RechartsDemo />
        </Card>
        <Card tag="Nivo" title="Красивые значения по умолчанию" text="Анимации, подписи, темы; выглядит дороже без дизайнера." note="Тяжелее Recharts; отлично для презентаций.">
          <NivoDemo />
        </Card>
        <Card tag="Visx" title="Низкий уровень" text="D3-примитивы в React: полный контроль, больше кода." note="Для нестандартных графиков, не для типового бара.">
          <VisxDemo />
        </Card>
        <Card tag="ECharts" title="Много данных и интерактив" text="Canvas, зум, подсказки, огромные наборы." note="Мощно, но тяжёлый рантайм.">
          <EChartsDemo />
        </Card>
        <Card tag="D3" title="Полный контроль" text="Оси и шкалы вручную; легко сделать ровно то, что нужно." note="Самый высокий порог входа.">
          <D3Demo />
        </Card>
        <Card tag="Observable Plot" title="Быстрый исследовательский график" text="Минимум кода для проверки гипотезы." note="Хорош для анализа, не для продукта.">
          <PlotDemo />
        </Card>
      </div>

      <h2 id="animation">Анимации</h2>
      <p className="lead">Анимация нужна только там, где показывает процесс или изменение состояния.</p>
      <div className="grid">
        <Card tag="Motion" title="React-анимация" text="Появление баров, переходы, микровзаимодействия." note="Лучший выбор для UI-анимации, не для «видео».">
          <MotionDemo />
        </Card>
        <Card tag="GSAP" title="Таймлайн" text="Сложная хореография SVG и DOM, точные задержки." note="Мощно; следите за лицензией и сложностью.">
          <GsapDemo />
        </Card>
        <Card tag="Lottie" title="After Effects → JSON" text="Готовая иллюстрация или небольшой цикл." note="Не для схем связей; для декоративных анимаций.">
          <LottieDemo />
        </Card>
        <Card tag="Rive" title="Интерактивная анимация" text="Состояния, ввод, реакции; один файл для web/mobile." note="Нужен редактор Rive; пример здесь — публичный демо-файл, не данные курса.">
          <RiveDemo />
        </Card>
      </div>

      <h2 id="canvas">Canvas и 3D</h2>
      <div className="grid">
        <Card tag="React Flow" title="Интерактивный граф" text="Узлы, связи, зум, обработка кликов." note="Для архитектуры и интерактивных схем, не для статичной картинки." wide>
          <ReactFlowDemo />
        </Card>
        <Card tag="react-three-fiber" title="3D" text="Три измерения для объёма, памяти или процесса." note="Для курса — редко; добавляет вес и сложность.">
          <R3FDemo />
        </Card>
        <Card tag="PixiJS" title="2D Canvas" text="Быстрая сцена с большим числом объектов." note="Для интерактива и игр, не для схем.">
          <PixiDemo />
        </Card>
        <Card tag="Konva" title="2D-сцена" text="Фигуры и текст на canvas с hit-тестами." note="Проще Pixi для схем и редакторов.">
          <KonvaDemo />
        </Card>
      </div>

      <h2 id="video">Видео</h2>
      <div className="grid">
        <Card tag="Remotion" title="React → MP4" text="Видео из React-компонентов и CSS." note="Хорош для озвученных роликов; требует рендера." wide>
          <video className="video" controls src="./videos/remotion.mp4" />
        </Card>
        <Card tag="Motion Canvas" title="Техническая векторная анимация" text="Генераторы, сцены, синхронизация с голосом." note="Лучший кандидат для explainer-видео." wide>
          <video className="video" controls src="./videos/motion-canvas.mp4" />
        </Card>
        <Card tag="Manim" title="Математика и алгоритмы" text="Точные геометрические построения и формулы." note="Только если тема математическая." wide>
          <video className="video" controls src="./videos/manim.mp4" />
        </Card>
      </div>

      <h2 id="summary">Как выбирать</h2>
      <div className="card">
        <div className="kv">
          <b>Книжная схема</b><span>Excalidraw или D2; SVG-исходник и подпись.</span>
          <b>Слайд</b><span>Excalidraw/D2 + Nivo/Recharts; не скриншот кода.</span>
          <b>Интерактив в LMS</b><span>React Flow или tldraw.</span>
          <b>Техническое видео</b><span>Motion Canvas; Remotion — если нужен React/озвучка.</span>
          <b>UI-анимация</b><span>Motion; Rive — если нужны состояния.</span>
          <b>График</b><span>Recharts для простого, Nivo для красивого, ECharts для больших данных.</span>
          <b>Не брать</b><span>Lottie для схем, 3D для всего, Rive без .riv-дизайнера.</span>
        </div>
      </div>
    </main>
  );
}
