import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Application, Graphics, Container } from 'pixi.js';
import { Stage, Layer, Rect, Text as KonvaText, Transformer } from 'react-konva';
import { benchmarkData, colors, maxNs } from '../data';
import {
  Code, Demo, DemoGrid, Note, ProsCons, Section, ToolHeader, Verdict,
} from '../ui';

function Bars3D() {
  const group = useRef(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.18;
  });
  return (
    <group ref={group} position={[0, -1, 0]}>
      {benchmarkData.map((d, i) => {
        const h = Math.max(0.4, (d.ns / maxNs) * 3.4);
        return (
          <mesh key={d.type} position={[(i - 1.5) * 1.8, h / 2, 0]} castShadow>
            <boxGeometry args={[1.1, h, 1.1]} />
            <meshStandardMaterial color={d.fill} roughness={0.35} metalness={0.15} />
          </mesh>
        );
      })}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={1} />
      </mesh>
    </group>
  );
}

function R3FPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'react-three-fiber', tag: '3D', summary: 'Three.js как React: сцены, материалы, свет, orbit-камера.', strong: ['3D-метафоры', 'объём и память', 'интерактив'], weak: ['вес', 'редко нужно в курсе'] }} group={{ title: 'Canvas и 3D' }} />
      <Section title="3D-сцена с управлением" lead="Вращайте мышью, приближайте колесом. Высота столбца — реальный benchmark.">
        <Demo title="Стоимость типов в 3D" caption="OrbitControls + свет + материалы." tall>
          <div className="r3f-wrap">
            <Canvas shadows camera={{ position: [5, 4, 8], fov: 42 }}>
              <ambientLight intensity={0.7} />
              <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
              <Bars3D />
              <OrbitControls enablePan={false} minDistance={5} maxDistance={14} />
            </Canvas>
            <div className="r3f-legend">
              {benchmarkData.map((d) => (
                <div key={d.type}>
                  <i style={{ background: d.fill }} />
                  <span>{d.type}</span>
                  <b>{d.ns.toFixed(2)} нс</b>
                </div>
              ))}
            </div>
          </div>
        </Demo>
        <Note>3D уместен для пространственных метафор: память, стек/куча, уровни. Для обычного графика он только мешает чтению.</Note>
      </Section>
      <Section title="Что ещё умеет" lead="Три.js — это полноценный 3D-движок, но в курсе нужен редко.">
        <ul className="check-list">
          <li>орбитальная камера и материалы;</li>
          <li>анимация по кадрам через `useFrame`;</li>
          <li>клики по объектам и подсветка;</li>
          <li>тяжёлый бандл и WebGL-требования.</li>
        </ul>
      </Section>
      <Code label="Сцена">{`<Canvas camera={{ position: [5, 4, 8] }}>
  <ambientLight />
  <mesh position={[0, 1, 0]}>
    <boxGeometry args={[1, 2, 1]} />
    <meshStandardMaterial color="#14b8a6" />
  </mesh>
  <OrbitControls />
</Canvas>`}</Code>
      <ProsCons tool={{ strong: ['3D-метафоры', 'объём и память', 'интерактив'], weak: ['вес', 'редко нужно в курсе'] }} />
      <Verdict>Брать точечно: стек/куча, память, многомерные данные. Не для каждого занятия.</Verdict>
    </div>
  );
}

function PixiParticles() {
  const ref = useRef(null);
  useEffect(() => {
    let app;
    let disposed = false;
    let ticker;
    (async () => {
      app = new Application();
      await app.init({ background: '#0f172a', resizeTo: ref.current, antialias: true });
      if (disposed) { app.destroy(true); return; }
      ref.current.appendChild(app.canvas);
      const dots = new Container();
      app.stage.addChild(dots);
      const particles = Array.from({ length: 90 }, () => {
        const g = new Graphics();
        const color = colors[Math.floor(Math.random() * colors.length)];
        g.circle(0, 0, 2 + Math.random() * 5).fill({ color, alpha: 0.35 + Math.random() * 0.6 });
        g.x = Math.random() * app.renderer.width;
        g.y = Math.random() * app.renderer.height;
        g.vx = (Math.random() - 0.5) * 0.7;
        g.vy = (Math.random() - 0.5) * 0.7;
        dots.addChild(g);
        return g;
      });
      ticker = () => {
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > app.renderer.width) p.vx *= -1;
          if (p.y < 0 || p.y > app.renderer.height) p.vy *= -1;
        });
      };
      app.ticker.add(ticker);
    })();
    return () => { disposed = true; if (app) { app.ticker.remove(ticker); app.destroy(true); } };
  }, []);
  return <div ref={ref} className="pixi-wrap" />;
}

function PixiPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'PixiJS', tag: '2D Canvas', summary: 'Быстрая 2D-сцена: частицы, фильтры, тысячи объектов.', strong: ['частицы', 'фильтры', 'производительность'], weak: ['схемы', 'доступность'] }} group={{ title: 'Canvas и 3D' }} />
      <Section title="Частицы в реальном времени" lead="90 объектов движутся и отражаются от границ. На canvas это дёшево; на DOM было бы дороже.">
        <Demo title="Particle field" caption="PixiJS v8, ticker и Graphics." tall>
          <PixiParticles />
        </Demo>
      </Section>
      <Section title="Где PixiJS оправдан" lead="Когда объектов много и важна частота кадров.">
        <ul className="check-list">
          <li>частицы, конфетти, фоновые сцены;</li>
          <li>canvas-редакторы и игры;</li>
          <li>фильтры и постобработка;</li>
          <li>не для текста и доступных схем.</li>
        </ul>
      </Section>
      <Code label="Инициализация">{`const app = new Application();
await app.init({ background: '#0f172a', resizeTo: el });
el.appendChild(app.canvas);
app.ticker.add(() => { /* анимация */ });`}</Code>
      <ProsCons tool={{ strong: ['частицы', 'фильтры', 'производительность'], weak: ['схемы', 'доступность'] }} />
      <Verdict>Брать для декоративной сцены или игры. Не для схем и учебного текста.</Verdict>
    </div>
  );
}

function KonvaPage() {
  const stageRef = useRef(null);
  const transformerRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [shapes, setShapes] = useState(() => benchmarkData.map((d, i) => ({
    id: d.type,
    x: 35 + i * 90,
    y: 50,
    width: 66,
    height: Math.max(40, (d.ns / maxNs) * 200),
    fill: d.fill,
  })));
  useEffect(() => {
    if (selected && transformerRef.current) {
      const node = stageRef.current.findOne(`#${selected}`);
      transformerRef.current.nodes([node]);
      transformerRef.current.getLayer().batchDraw();
    } else if (transformerRef.current) {
      transformerRef.current.nodes([]);
    }
  }, [selected]);
  const updateShape = (id, patch) => setShapes((items) => items.map((s) => s.id === id ? { ...s, ...patch } : s));
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Konva', tag: '2D-сцена', summary: 'Фигуры и текст на canvas: drag, transform, слои, hit-тесты.', strong: ['редакторы', 'drag-and-drop', 'схемы'], weak: ['верстка текста', 'доступность'] }} group={{ title: 'Canvas и 3D' }} />
      <Section title="Drag, resize и выделение" lead="Каждый столбец можно двигать и растягивать за углы. Это основа редактора схем.">
        <Demo title="Редактор столбцов" caption="Кликните фигуру, потяните за угол, затем перетащите." tall>
          <div className="konva-wrap">
            <Stage
              width={780}
              height={380}
              ref={stageRef}
              onMouseDown={(e) => { if (e.target === e.target.getStage()) setSelected(null); }}
            >
              <Layer>
                <KonvaText x={24} y={12} text="Стоимость типов: drag + resize" fontSize={16} fill="#64748b" />
                {shapes.map((s) => (
                  <React.Fragment key={s.id}>
                    <Rect
                      id={s.id}
                      x={s.x}
                      y={s.y}
                      width={s.width}
                      height={s.height}
                      fill={s.fill}
                      cornerRadius={8}
                      draggable
                      onClick={() => setSelected(s.id)}
                      onTap={() => setSelected(s.id)}
                      onDragEnd={(e) => updateShape(s.id, { x: e.target.x(), y: e.target.y() })}
                      onTransformEnd={(e) => {
                        const node = e.target;
                        updateShape(s.id, {
                          x: node.x(), y: node.y(),
                          width: Math.max(30, node.width() * node.scaleX()),
                          height: Math.max(30, node.height() * node.scaleY()),
                        });
                        node.scaleX(1); node.scaleY(1);
                      }}
                    />
                    <KonvaText x={s.x} y={s.y + s.height + 8} width={s.width} align="center" text={s.id} fontSize={12} fill="#0f2740" listening={false} />
                  </React.Fragment>
                ))}
                <Transformer ref={transformerRef} rotateEnabled={false} boundBoxFunc={(oldBox, newBox) => newBox.width < 30 || newBox.height < 30 ? oldBox : newBox} />
              </Layer>
            </Stage>
          </div>
        </Demo>
      </Section>
      <Note>Konva проще Pixi для схем и редакторов: есть фигуры, текст, трансформер. Но доступность и выделение текста остаются проблемой canvas.</Note>
      <ProsCons tool={{ strong: ['редакторы', 'drag-and-drop', 'схемы'], weak: ['верстка текста', 'доступность'] }} />
      <Verdict>Брать для интерактивного редактора в LMS. Для статичной схемы — SVG/D2.</Verdict>
    </div>
  );
}

export { R3FPage, PixiPage, KonvaPage };
