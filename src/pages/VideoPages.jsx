import React from 'react';
import { Player } from '@remotion/player';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  Code, Demo, DemoGrid, Note, ProsCons, Section, ToolHeader, Verdict,
} from '../ui';

function RemotionScene() {
  const frame = useCurrentFrame();
  const values = [
    { label: 'int', value: 2.27, color: '#14b8a6' },
    { label: 'long', value: 2.16, color: '#0ea5e9' },
    { label: 'double', value: 2.81, color: '#f59e0b' },
    { label: 'decimal', value: 13.38, color: '#ef4444' },
  ];
  const max = 13.38;
  return (
    <AbsoluteFill style={{ background: '#0f2740', padding: 56, color: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ fontSize: 22, color: '#94a3b8', letterSpacing: 2, textTransform: 'uppercase' }}>Visual Lab · Remotion Player</div>
      <div style={{ fontSize: 52, fontWeight: 700, marginTop: 10 }}>Стоимость типа — это время</div>
      <div style={{ marginTop: 36, display: 'grid', gap: 18 }}>
        {values.map((v, i) => {
          const width = interpolate(frame, [i * 12, i * 12 + 28], [0, (v.value / max) * 100], { extrapolateRight: 'clamp' });
          return (
            <div key={v.label} style={{ display: 'grid', gridTemplateColumns: '110px 1fr 110px', gap: 18, alignItems: 'center' }}>
              <div style={{ fontSize: 26 }}>{v.label}</div>
              <div style={{ height: 22, background: '#1e3a5f', borderRadius: 6, overflow: 'hidden' }}>
                <div style={{ width: `${width}%`, height: '100%', background: v.color, borderRadius: 6 }} />
              </div>
              <div style={{ fontSize: 24, textAlign: 'right', color: v.color }}>{v.value.toFixed(2)} нс</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 38, fontSize: 20, color: '#94a3b8' }}>Кадр {frame + 1}: React-компонент, а не записанное видео</div>
    </AbsoluteFill>
  );
}

function RemotionPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Remotion', tag: 'React → MP4', summary: 'Видео из React-компонентов: тайминг, CSS, озвучка, Player.', strong: ['озвученные ролики', 'React-код', 'автоматизация'], weak: ['рендер', 'вес'] }} group={{ title: 'Видео' }} />
      <Section title="Живой плеер" lead="Слева — настоящий Remotion Player, который играет React-компонент. Справа — готовый MP4, отрендеренный из того же подхода.">
        <DemoGrid>
          <Demo title="Player: React-композиция" caption="Можно перемотать; это не GIF.">
            <div className="remotion-wrap">
              <Player
                component={RemotionScene}
                durationInFrames={150}
                compositionWidth={1280}
                compositionHeight={720}
                fps={30}
                controls
                loop
                style={{ width: '100%', height: '100%' }}
              />
            </div>
          </Demo>
          <Demo title="Готовый MP4" caption="Рендер Remotion CLI.">
            <video className="video" controls src="./videos/remotion.mp4" />
          </Demo>
        </DemoGrid>
      </Section>
      <Section title="Когда это нужно" lead="Remotion — не инструмент для слайда. Это способ сделать ролик, который повторяет одни и те же данные и легко обновляется.">
        <ul className="check-list">
          <li>озвученный explainer с таймингом;</li>
          <li>автоматическая серия роликов по данным;</li>
          <li>React-код и CSS вместо видеоредактора;</li>
          <li>рендер требует Node/Chrome и времени.</li>
        </ul>
      </Section>
      <Code label="Композиция">{`const frame = useCurrentFrame();
<div style={{ width: \`\${interpolate(frame, [0, 30], [0, 100])}%\` }} />`}</Code>
      <ProsCons tool={{ strong: ['озвученные ролики', 'React-код', 'автоматизация'], weak: ['рендер', 'вес'] }} />
      <Verdict>Брать для записанных explainer-роликов с озвучкой. Для живой схемы — SVG/React Flow.</Verdict>
    </div>
  );
}

function MotionCanvasPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Motion Canvas', tag: 'техническое видео', summary: 'Векторные explainer-сцены: генераторы, синхронизация с голосом.', strong: ['технические explainer', 'точная анимация', 'редактор'], weak: ['отдельный проект', 'CLI-рендер'] }} group={{ title: 'Видео' }} />
      <Section title="Записанный explainer" lead="Видео ниже — реальная сцена Motion Canvas: четыре столбца, оси, подписи. В редакторе видно таймлайн и предпросмотр.">
        <Demo title="Сцена с четырьмя столбцами" caption="Запись preview через Playwright; отдельного CLI-рендера в проекте нет." tall>
          <video className="video" controls src="./videos/motion-canvas.mp4" />
        </Demo>
      </Section>
      <Section title="Сильные стороны" lead="Motion Canvas создан для технических explainer-видео: код сцены, генераторы и точная синхронизация.">
        <ul className="check-list">
          <li>векторная графика и математика;</li>
          <li>редактор с таймлайном;</li>
          <li>синхронизация с голосом;</li>
          <li>отдельный Vite-проект и рендер.</li>
        </ul>
      </Section>
      <Code label="Сцена">{`yield* rect().fill('#14b8a6').width(120);
yield* all(
  bar().scale.y(2, 0.6),
  text('decimal').opacity(1, 0.3),
);`}</Code>
      <ProsCons tool={{ strong: ['технические explainer', 'точная анимация', 'редактор'], weak: ['отдельный проект', 'CLI-рендер'] }} />
      <Verdict>Брать для одного качественного технического ролика. Для повседневных слайдов — слишком тяжёлый процесс.</Verdict>
    </div>
  );
}

function ManimPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Manim', tag: 'математика', summary: 'Точные геометрические построения, формулы, алгоритмы.', strong: ['математика', 'алгоритмы', 'научная наглядность'], weak: ['Python-порог', 'не для UI'] }} group={{ title: 'Видео' }} />
      <Section title="Математическая анимация" lead="Manim показывает то, что трудно нарисовать вручную: графики, преобразования, пошаговые алгоритмы.">
        <Demo title="Демо-сцена" caption="Видео 1280×720, 8 секунд." tall>
          <video className="video" controls src="./videos/manim.mp4" />
        </Demo>
      </Section>
      <Section title="Где Manim уместен" lead="Только если тема математическая или алгоритмическая.">
        <ul className="check-list">
          <li>графики функций и преобразования;</li>
          <li>алгоритмы и структуры данных;</li>
          <li>точные геометрические построения;</li>
          <li>Python-код и отдельный рендер.</li>
        </ul>
      </Section>
      <Code label="Сцена">{`class Bars(Scene):
    def construct(self):
        bars = VGroup(*[Rectangle(height=h) for h in heights])
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars]))`}</Code>
      <ProsCons tool={{ strong: ['математика', 'алгоритмы', 'научная наглядность'], weak: ['Python-порог', 'не для UI'] }} />
      <Verdict>Брать для математики и алгоритмов. Для курса системного программирования — редко.</Verdict>
    </div>
  );
}

export { RemotionPage, MotionCanvasPage, ManimPage };
