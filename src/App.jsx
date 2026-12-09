import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { groups, tools } from './data';

const LabPage = lazy(() => import('./pages/LabPage'));

const pages = {
  excalidraw: lazy(() => import('./pages/DiagramPages').then((m) => ({ default: m.ExcalidrawPage }))),
  mermaid: lazy(() => import('./pages/DiagramPages').then((m) => ({ default: m.MermaidPage }))),
  d2: lazy(() => import('./pages/DiagramPages').then((m) => ({ default: m.D2Page }))),
  tldraw: lazy(() => import('./pages/DiagramPages').then((m) => ({ default: m.TldrawPage }))),
  'react-flow': lazy(() => import('./pages/DiagramPages').then((m) => ({ default: m.ReactFlowPage }))),
  recharts: lazy(() => import('./pages/ChartPages').then((m) => ({ default: m.RechartsPage }))),
  nivo: lazy(() => import('./pages/ChartPages').then((m) => ({ default: m.NivoPage }))),
  visx: lazy(() => import('./pages/ChartPages').then((m) => ({ default: m.VisxPage }))),
  echarts: lazy(() => import('./pages/ChartPages').then((m) => ({ default: m.EChartsPage }))),
  d3: lazy(() => import('./pages/ChartPages').then((m) => ({ default: m.D3Page }))),
  plot: lazy(() => import('./pages/ChartPages').then((m) => ({ default: m.PlotPage }))),
  motion: lazy(() => import('./pages/AnimationPages').then((m) => ({ default: m.MotionPage }))),
  gsap: lazy(() => import('./pages/AnimationPages').then((m) => ({ default: m.GsapPage }))),
  lottie: lazy(() => import('./pages/AnimationPages').then((m) => ({ default: m.LottiePage }))),
  rive: lazy(() => import('./pages/AnimationPages').then((m) => ({ default: m.RivePage }))),
  r3f: lazy(() => import('./pages/CanvasPages').then((m) => ({ default: m.R3FPage }))),
  pixi: lazy(() => import('./pages/CanvasPages').then((m) => ({ default: m.PixiPage }))),
  konva: lazy(() => import('./pages/CanvasPages').then((m) => ({ default: m.KonvaPage }))),
  remotion: lazy(() => import('./pages/VideoPages').then((m) => ({ default: m.RemotionPage }))),
  'motion-canvas': lazy(() => import('./pages/VideoPages').then((m) => ({ default: m.MotionCanvasPage }))),
  manim: lazy(() => import('./pages/VideoPages').then((m) => ({ default: m.ManimPage }))),
  spectacle: lazy(() => import('./pages/PresentationPages').then((m) => ({ default: m.SpectaclePage }))),
  reveal: lazy(() => import('./pages/PresentationPages').then((m) => ({ default: m.RevealPage }))),
  slidev: lazy(() => import('./pages/PresentationPages').then((m) => ({ default: m.SlidevPage }))),
  'mdx-deck': lazy(() => import('./pages/PresentationPages').then((m) => ({ default: m.MdxDeckPage }))),
  'react-pdf': lazy(() => import('./pages/PresentationPages').then((m) => ({ default: m.ReactPdfPage }))),
};

function useHash() {
  const [hash, setHash] = useState(window.location.hash.replace(/^#\/?/, ''));
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash.replace(/^#\/?/, ''));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

function Catalog() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter((tool) => `${tool.name} ${tool.tag} ${tool.summary}`.toLowerCase().includes(q));
  }, [query]);
  return (
    <main className="catalog-page">
      <header className="hero">
        <div className="hero-kicker">Visual Lab · 26 инструментов</div>
        <h1>Каждый инструмент — отдельно</h1>
        <p>
          Не одна витрина с одинаковыми барами, а страницы возможностей: схемы, графики,
          анимации, canvas, видео и React-презентации. Выбирайте инструмент и смотрите,
          что он умеет на самом деле.
        </p>
        <div className="hero-stats">
          <div><b>21</b><span>инструмент визуала</span></div>
          <div><b>5</b><span>форматов презентаций</span></div>
          <div><b>6</b><span>групп инструментов</span></div>
          <div><b>lazy</b><span>тяжёлые сцены — по клику</span></div>
        </div>
        <a className="hero-lab-link" href="#/lab">
          Практики и 5 комбинаций <span>→</span>
        </a>
      </header>

      <div className="catalog-tools">
        <input
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Найти инструмент"
          aria-label="Поиск инструмента"
        />
        <span className="catalog-count">{filtered.length} из {tools.length}</span>
      </div>

      {groups.map((group) => {
        const items = filtered.filter((tool) => tool.group === group.id);
        if (!items.length) return null;
        return (
          <section className="catalog-group" key={group.id}>
            <div className="group-head">
              <h2>{group.title}</h2>
              <p>{group.lead}</p>
            </div>
            <div className="tool-grid">
              {items.map((tool) => (
                <a className="tool-card" href={`#/tool/${tool.id}`} key={tool.id}>
                  <div className="tool-card-top">
                    <span className="tag">{tool.tag}</span>
                    <span className="arrow">↗</span>
                  </div>
                  <h3>{tool.name}</h3>
                  <p>{tool.summary}</p>
                  <div className="chips">
                    {tool.strong.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
                  </div>
                </a>
              ))}
            </div>
          </section>
        );
      })}

      <footer className="catalog-footer">
        <p>Данные benchmark — реальный .NET 10 Release. Синтетические наборы помечены «демо-данные».</p>
        <p><a href="https://github.com/artemovsergey/visuals-lab" target="_blank" rel="noreferrer">Исходники на GitHub</a> · <a href="./REPORT.md" target="_blank" rel="noreferrer">Полный отчёт</a></p>
      </footer>
    </main>
  );
}

export default function App() {
  const hash = useHash();
  const match = hash.match(/^tool\/([^/]+)/);
  const id = match?.[1];
  const Page = id ? pages[id] : null;

  if (hash === 'lab' || hash === 'lab/') {
    return (
      <Suspense fallback={<div className="page-loading">Загружаю практики…</div>}>
        <LabPage />
      </Suspense>
    );
  }

  if (Page) {
    return (
      <Suspense fallback={<div className="page-loading">Загружаю инструмент…</div>}>
        <Page />
      </Suspense>
    );
  }
  return <Catalog />;
}
