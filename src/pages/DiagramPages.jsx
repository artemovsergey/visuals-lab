import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  ReactFlow, Background, Controls, MiniMap, Handle, Position,
  useNodesState, useEdgesState, addEdge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Tldraw, toRichText } from 'tldraw';
import 'tldraw/tldraw.css';
import mermaid from 'mermaid';
import { Excalidraw, convertToExcalidrawElements } from '@excalidraw/excalidraw';
import '@excalidraw/excalidraw/index.css';
import { flowEdges, flowNodes } from '../data';
import {
  Code, DataBadge, Demo, DemoGrid, Note, ProsCons, Section, ToolHeader, Verdict,
} from '../ui';

const mermaidTheme = {
  theme: 'base',
  themeVariables: {
    fontFamily: 'Inter, system-ui, sans-serif',
    primaryColor: '#ccfbf1',
    primaryTextColor: '#0f2740',
    primaryBorderColor: '#0f766e',
    lineColor: '#64748b',
    secondaryColor: '#e0f2fe',
    tertiaryColor: '#f8fafc',
  },
};

mermaid.initialize({ startOnLoad: false, ...mermaidTheme });

function MermaidDiagram({ code }) {
  const rawId = useId().replace(/[:]/g, '');
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    let alive = true;
    mermaid.render(`m-${rawId}`, code).then((result) => {
      if (alive) setSvg(result.svg);
    }).catch((err) => {
      if (alive) setError(String(err?.message || err));
    });
    return () => { alive = false; };
  }, [code, rawId]);
  if (error) return <Note warn>{error}</Note>;
  if (!svg) return <div className="loading">Рисую схему…</div>;
  return <div className="mermaid-output" dangerouslySetInnerHTML={{ __html: svg }} />;
}

const mermaidExamples = [
  {
    title: 'Flowchart: маршрут занятия',
    code: `flowchart LR
  A["Тип данных"] --> B{"Нужна дробь?"}
  B -- да --> C["double / decimal"]
  B -- нет --> D["int / long"]
  C --> E["Проверка диапазона"]
  D --> E`,
  },
  {
    title: 'Sequence: запрос в API',
    code: `sequenceDiagram
  participant S as Студент
  participant A as API
  participant D as База
  S->>A: POST /orders
  A->>D: INSERT order
  D-->>A: id
  A-->>S: 201 Created`,
  },
  {
    title: 'Class: модель данных',
    code: `classDiagram
  class Order {
    +int Id
    +decimal Total
    +AddItem()
  }
  class Customer {
    +string Name
  }
  Customer "1" --> "*" Order : делает`,
  },
  {
    title: 'State: состояния заказа',
    code: `stateDiagram-v2
  [*] --> New
  New --> Paid : оплата
  Paid --> Shipped : сборка
  Shipped --> Done : получение
  Paid --> Refunded : возврат`,
  },
];

function ExcalidrawPage() {
  const initialData = useMemo(() => {
    try {
      return {
        elements: convertToExcalidrawElements([
          { type: 'rectangle', id: 'int', x: 40, y: 150, width: 240, height: 120, backgroundColor: '#ccfbf1', strokeColor: '#0f766e', label: { text: 'int\n2,27 нс', fontSize: 20 } },
          { type: 'rectangle', id: 'long', x: 360, y: 150, width: 240, height: 120, backgroundColor: '#e0f2fe', strokeColor: '#0369a1', label: { text: 'long\n2,16 нс', fontSize: 20 } },
          { type: 'rectangle', id: 'double', x: 680, y: 150, width: 240, height: 120, backgroundColor: '#fef3c7', strokeColor: '#b45309', label: { text: 'double\n2,81 нс', fontSize: 20 } },
          { type: 'rectangle', id: 'decimal', x: 360, y: 350, width: 240, height: 120, backgroundColor: '#fee2e2', strokeColor: '#b91c1c', label: { text: 'decimal\n13,38 нс', fontSize: 20 } },
          { type: 'arrow', x: 280, y: 210, start: { id: 'int' }, end: { id: 'long' }, strokeColor: '#64748b' },
          { type: 'arrow', x: 600, y: 210, start: { id: 'long' }, end: { id: 'double' }, strokeColor: '#64748b' },
          { type: 'arrow', x: 480, y: 272, width: 0, height: 78, points: [[0, 0], [0, 78]], strokeColor: '#64748b', endArrowhead: 'arrow' },
        ]),
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Excalidraw', tag: 'доска', summary: 'Рукописная схема и живая доска: свободные фигуры, стрелки, текст, картинки.', strong: ['концепты', 'правки руками', 'PNG/SVG'], weak: ['точные схемы', 'JSON-версии'] }} group={{ title: 'Схемы и доски' }} />
      <Section title="Что умеет" lead="Это не картинка: ниже настоящий React-компонент Excalidraw. Фигуры можно двигать, менять цвет, добавлять стрелки и текст.">
        <Demo title="Живая доска с готовой сценой" caption="Попробуйте подвинуть блок или нарисовать стрелку между типами." tall>
          <div className="excalidraw-wrap">
            <Excalidraw initialData={initialData} theme="light" />
          </div>
        </Demo>
        <Note>В курс доска попадает как `.excalidraw` + PNG-предпросмотр. JSON версионируется, PNG нужен для быстрого просмотра и печати.</Note>
      </Section>
      <Section title="Второй сценарий: доска-презентация" lead="Ту же технологию можно использовать для 14 кадров 1600×900: каждый кадр — слайд с заголовком, текстом и схемой.">
        <DemoGrid>
          <Demo title="Кадр 1: титул">
            <img className="static-img" src="./static/excalidraw.png" alt="Пример доски Excalidraw" />
          </Demo>
          <Demo title="Что важно" >
            <ul className="check-list">
              <li>исходник `.excalidraw` хранится рядом с рендером;</li>
              <li>размер кадра 1600×900 и крупный кегль;</li>
              <li>PNG — предпросмотр, а не единственный формат;</li>
              <li>share-ссылка на excalidraw.com — для правок.</li>
            </ul>
          </Demo>
        </DemoGrid>
      </Section>
      <Section title="Код" lead="Минимальный React-компонент с готовой сценой.">
        <Code label="JSX">{`<Excalidraw
  initialData={{ elements: convertToExcalidrawElements([...]) }}
  theme="light"
/>`}</Code>
      </Section>
      <ProsCons tool={{ strong: ['концепты и связи', 'правки руками', 'экспорт PNG/SVG'], weak: ['точные архитектурные схемы', 'версии JSON вручную'] }} />
      <Verdict>Брать для концептов, доски-презентации и мест, где студент должен сам собрать схему. Для точной архитектуры — D2.</Verdict>
    </div>
  );
}

function MermaidPage() {
  const [active, setActive] = useState(0);
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Mermaid', tag: 'текст → схема', summary: 'Схема живёт в Markdown: flowchart, sequence, class, state, ER, Gantt.', strong: ['diff и ревью', 'документация', 'быстрый старт'], weak: ['типографика', 'сложный layout'] }} group={{ title: 'Схемы и доски' }} />
      <Section title="Четыре типа схем" lead="Один и тот же Markdown-блок превращается в разные диаграммы. Переключайте примеры: это не четыре картинки, а четыре языка описания.">
        <div className="tab-row">
          {mermaidExamples.map((item, i) => (
            <button key={item.title} className={`tab${i === active ? ' active' : ''}`} onClick={() => setActive(i)}>{item.title.split(':')[0]}</button>
          ))}
        </div>
        <DemoGrid wide>
          <Demo title={mermaidExamples[active].title} caption="Рендер в браузере, без отдельного CLI." tall>
            <MermaidDiagram code={mermaidExamples[active].code} />
          </Demo>
          <Demo title="Исходник" caption="Живёт в Markdown и ревьюится как код.">
            <Code>{mermaidExamples[active].code}</Code>
          </Demo>
        </DemoGrid>
      </Section>
      <Section title="Когда Mermaid — лучший выбор" lead="Документация, README, методички и всё, что должно пережить смену дизайнера.">
        <ul className="check-list">
          <li>схема рядом с текстом, а не в отдельном редакторе;</li>
          <li>изменения видны в diff;</li>
          <li>экспорт SVG/PNG через CLI для печати;</li>
          <li>не подходит для сложной типографики и ручной композиции.</li>
        </ul>
      </Section>
      <ProsCons tool={{ strong: ['diff и ревью', 'документация', 'быстрый старт'], weak: ['типографика', 'сложные layout-ы'] }} />
      <Verdict>Брать как основной формат схем в Markdown-курсе. Для красивых слайдов — D2 или Excalidraw.</Verdict>
    </div>
  );
}

function D2Page() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'D2', tag: 'декларативная схема', summary: 'Современный синтаксис и аккуратный авто-layout для архитектуры и потоков.', strong: ['архитектура', 'sequence и ER', 'красиво по умолчанию'], weak: ['отдельный CLI', 'больше весит'] }} group={{ title: 'Схемы и доски' }} />
      <Section title="Три разных типа схем" lead="D2 умеет не только блоки: sequence, SQL-таблицы и архитектура описываются одним текстовым синтаксисом. Ниже — результат компиляции, а не макет.">
        <Demo title="Архитектура" caption="Схема лаборатории: от данных до публикации. Нажмите на картинку, чтобы открыть SVG отдельно." tall>
          <a className="img-link" href="./static/d2.svg" target="_blank" rel="noreferrer">
            <img className="static-img contain" src="./static/d2.svg" alt="Архитектура в D2" />
          </a>
        </Demo>
        <DemoGrid>
          <Demo title="Sequence" caption="Заказ в API: сообщения и участники. Открывается отдельным SVG.">
            <a className="img-link" href="./static/d2-sequence.svg" target="_blank" rel="noreferrer">
              <img className="static-img d2-tall" src="./static/d2-sequence.svg" alt="Sequence-диаграмма в D2" />
            </a>
          </Demo>
          <Demo title="SQL-таблицы" caption="Связи customers → orders → order_items.">
            <a className="img-link" href="./static/d2-sql.svg" target="_blank" rel="noreferrer">
              <img className="static-img" src="./static/d2-sql.svg" alt="SQL-таблицы в D2" />
            </a>
          </Demo>
        </DemoGrid>
      </Section>
      <Section title="Исходник" lead="Тот же текст можно держать в репозитории и пересобирать при изменении модели данных.">
        <DemoGrid>
          <Demo title="Sequence">
            <Code>{`shape: sequence_diagram
Student -> API: POST /orders
API -> DB: INSERT order
DB -> API: id = 42
API -> Student: 201 Created`}</Code>
          </Demo>
          <Demo title="SQL-таблицы">
            <Code>{`orders: {
  shape: sql-table
  id: int
  total: decimal
}
customers.id -> orders.customer_id`}</Code>
          </Demo>
        </DemoGrid>
      </Section>
      <Section title="Почему D2" lead="Это компромисс между текстовой схемой и дизайном: меньше ручной работы, чем в Excalidraw, и больше контроля, чем в Mermaid.">
        <ul className="check-list">
          <li>авто-layout и аккуратные отступы;</li>
          <li>подходит для архитектуры и потоков данных;</li>
          <li>нужен CLI `d2` и отдельная сборка;</li>
          <li>для рукописного концепта всё же Excalidraw.</li>
        </ul>
      </Section>
      <ProsCons tool={{ strong: ['архитектура', 'sequence и ER', 'красиво по умолчанию'], weak: ['отдельный CLI', 'больше весит'] }} />
      <Verdict>Брать для архитектурных схем и README, где важна аккуратная картинка без дизайнера.</Verdict>
    </div>
  );
}

function TldrawPage() {
  const onMount = (editor) => {
    if (editor.getCurrentPageShapes().length > 0) return;
    const shapes = [
      { type: 'geo', x: 60, y: 70, props: { geo: 'rectangle', w: 220, h: 110, color: 'light-green', fill: 'solid', richText: toRichText('Тип данных'), labelColor: 'black', align: 'middle', verticalAlign: 'middle' } },
      { type: 'geo', x: 390, y: 70, props: { geo: 'ellipse', w: 210, h: 110, color: 'light-blue', fill: 'solid', richText: toRichText('Проверка'), labelColor: 'black', align: 'middle', verticalAlign: 'middle' } },
      { type: 'geo', x: 690, y: 70, props: { geo: 'rectangle', w: 230, h: 110, color: 'orange', fill: 'solid', richText: toRichText('Публикация'), labelColor: 'black', align: 'middle', verticalAlign: 'middle' } },
      { type: 'arrow', x: 285, y: 125, props: { start: { x: 0, y: 0 }, end: { x: 100, y: 0 }, color: 'black', arrowheadEnd: 'arrow' } },
      { type: 'arrow', x: 605, y: 125, props: { start: { x: 0, y: 0 }, end: { x: 80, y: 0 }, color: 'black', arrowheadEnd: 'arrow' } },
      { type: 'text', x: 60, y: 240, props: { richText: toRichText('Это полноценный редактор: рисуйте, двигайте, добавляйте фигуры.'), color: 'black', size: 'm' } },
    ];
    editor.createShapes(shapes);
    editor.zoomToFit({ animation: { duration: 0 } });
  };
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'tldraw', tag: 'React-канвас', summary: 'Полноценная доска в React: фигуры, рисование, стрелки, текст, изображения.', strong: ['студент работает руками', 'кастомные фигуры', 'LMS-интерактив'], weak: ['production-лицензия', 'редактор, не генератор'] }} group={{ title: 'Схемы и доски' }} />
      <Section title="Живой редактор" lead="Это встроенный tldraw: можно рисовать, двигать фигуры и добавлять текст. В курсе так можно дать студенту собрать схему самому.">
        <Demo title="Доска студента" caption="Попробуйте инструмент «перо» и перетащите блок." tall>
          <div className="tldraw-wrap"><Tldraw persistenceKey="visual-lab-tldraw-page" onMount={onMount} /></div>
        </Demo>
        <Note warn>В production tldraw требует лицензию; для внутреннего прототипа и обучения проверьте условия. Это не генератор готовой схемы, а среда работы.</Note>
      </Section>
      <Section title="Где пригодится" lead="Не как замена лекции, а как упражнение: студент собирает модель данных или блок-схему алгоритма.">
        <ul className="check-list">
          <li>практика «собери схему связей»;</li>
          <li>разбор ошибок на общей доске;</li>
          <li>кастомные фигуры под типы языка;</li>
          <li>экспорт PNG для отчёта.</li>
        </ul>
      </Section>
      <ProsCons tool={{ strong: ['студент работает руками', 'кастомные фигуры', 'LMS-интерактив'], weak: ['production-лицензия', 'это редактор, а не генератор'] }} />
      <Verdict>Брать, если нужен интерактивный canvas в LMS и есть лицензия. Для статичной схемы — Mermaid/D2.</Verdict>
    </div>
  );
}

function CourseNode({ data }) {
  return (
    <div className="flow-node">
      <Handle type="target" position={Position.Left} />
      <b>{data.label}</b>
      <span>{data.detail}</span>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

function ReactFlowPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState(flowNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(flowEdges);
  const [animated, setAnimated] = useState(true);
  const addNode = () => {
    const id = `n${nodes.length + 1}`;
    setNodes((current) => [...current, {
      id,
      type: 'course',
      position: { x: 250 + (nodes.length % 3) * 240, y: 280 + (nodes.length % 2) * 80 },
      data: { label: `check-${nodes.length + 1}`, detail: 'новый шаг' },
    }]);
  };
  const addEdge = () => {
    const source = nodes[nodes.length - 1]?.id;
    const target = nodes[nodes.length - 2]?.id;
    if (!source || !target) return;
    setEdges((current) => addEdge({ id: `e-${Date.now()}`, source, target, label: 'новая связь' }, current));
  };
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'React Flow', tag: 'интерактивный граф', summary: 'Узлы и связи с зумом, drag, minimap и собственными компонентами.', strong: ['архитектура курса', 'клики и состояния', 'LMS-навигация'], weak: ['статические картинки', 'сложные layout-алгоритмы'] }} group={{ title: 'Схемы и доски' }} />
      <Section title="Живой граф пайплайна" lead="Узлы можно двигать, связи — добавлять, карта — масштабировать. Это уже не картинка, а интерфейс.">
        <div className="flow-toolbar">
          <button className="button" onClick={addNode}>Добавить шаг</button>
          <button className="button" onClick={addEdge}>Связать</button>
          <button className="button ghost" onClick={() => setAnimated((v) => !v)}>{animated ? 'Выключить анимацию' : 'Включить анимацию'}</button>
        </div>
        <Demo title="Пайплайн курса" caption="Потяните узел, используйте колесо для зума и minimap." tall>
          <div className="flow-wrap large">
            <ReactFlow
              nodes={nodes.map((n) => ({ ...n, data: { ...n.data } }))}
              edges={edges.map((e) => ({ ...e, animated }))}
              nodeTypes={{ course: CourseNode }}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={(p) => setEdges((e) => addEdge(p, e))}
              fitView
            >
              <Background />
              <Controls />
              <MiniMap pannable zoomable />
            </ReactFlow>
          </div>
        </Demo>
      </Section>
      <Section title="Второй сценарий: решение" lead="Тот же компонент подходит для дерева решений и навигации по курсу: клик по узлу открывает материал.">
        <DemoGrid>
          <Demo title="Дерево выбора типа">
            <Code>{`Нужна дробь? ── да ──> decimal / double
       │
       нет
       │
       int / long ──> проверка диапазона`}</Code>
          </Demo>
          <Demo title="Что даёт интерактив">
            <ul className="check-list">
              <li>клик по узлу — переход к лекции;</li>
              <li>состояние «изучено / не изучено»;</li>
              <li>зум и обзор всей карты;</li>
              <li>кастомные узлы с прогрессом.</li>
            </ul>
          </Demo>
        </DemoGrid>
      </Section>
      <ProsCons tool={{ strong: ['архитектура курса', 'клики и состояния', 'LMS-навигация'], weak: ['статические картинки', 'сложные layout-алгоритмы'] }} />
      <Verdict>Брать для интерактивной карты курса и навигации в LMS. Для печатной схемы — D2/Mermaid.</Verdict>
    </div>
  );
}

export { ExcalidrawPage, MermaidPage, D2Page, TldrawPage, ReactFlowPage };
