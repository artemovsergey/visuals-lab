import benchmark from '../data/benchmark.json';

export const colors = ['#14b8a6', '#0ea5e9', '#f59e0b', '#ef4444'];
export const benchmarkData = benchmark.results.map((row, i) => ({
  ...row,
  fill: colors[i],
}));
export const maxNs = Math.max(...benchmarkData.map((d) => d.ns));

// Синтетические данные только для показа возможностей графиков.
// Это не замеры: подписаны на страницах как «демо-данные».
export const months = [
  'янв', 'фев', 'мар', 'апр', 'май', 'июн',
  'июл', 'авг', 'сен', 'окт', 'ноя', 'дек',
].map((month, i) => ({
  month,
  int: 2.1 + Math.sin(i / 2) * 0.25,
  decimal: 12.6 + Math.cos(i / 2) * 1.1,
}));

export const categories = [
  { name: 'Модель', value: 38 },
  { name: 'Запрос', value: 24 },
  { name: 'Валидация', value: 19 },
  { name: 'Тесты', value: 12 },
  { name: 'Документация', value: 7 },
];

export const scatter = Array.from({ length: 48 }, (_, i) => ({
  hours: 2 + (i % 12) * 1.7,
  errors: Math.max(0, Math.round(14 - (i % 12) * 0.8 + (i % 5) * 1.4)),
  group: i % 3 === 0 ? 'лекции' : i % 3 === 1 ? 'практики' : 'видео',
}));

export const heatmap = [
  { tool: 'Excalidraw', skill: 'схемы', value: 5 },
  { tool: 'Excalidraw', skill: 'интерактив', value: 3 },
  { tool: 'Mermaid', skill: 'схемы', value: 4 },
  { tool: 'Mermaid', skill: 'интерактив', value: 1 },
  { tool: 'D2', skill: 'схемы', value: 5 },
  { tool: 'D2', skill: 'интерактив', value: 1 },
  { tool: 'React Flow', skill: 'схемы', value: 3 },
  { tool: 'React Flow', skill: 'интерактив', value: 5 },
];

export const flowNodes = [
  { id: 'source', type: 'course', position: { x: 20, y: 150 }, data: { label: 'lecture-01.md', detail: 'источник' } },
  { id: 'agent', type: 'course', position: { x: 270, y: 40 }, data: { label: 'lecturer-agent', detail: 'пишет материал' } },
  { id: 'gate', type: 'course', position: { x: 520, y: 150 }, data: { label: 'check_materials', detail: 'ворота качества' } },
  { id: 'site', type: 'course', position: { x: 770, y: 40 }, data: { label: 'Pages', detail: 'публикация' } },
];

export const flowEdges = [
  { id: 'e1', source: 'source', target: 'agent', label: 'промпт', animated: true },
  { id: 'e2', source: 'agent', target: 'gate', label: 'markdown', animated: true },
  { id: 'e3', source: 'gate', target: 'site', label: 'review', animated: true },
];

export const tools = [
  {
    id: 'excalidraw', group: 'diagrams', name: 'Excalidraw', tag: 'доска',
    summary: 'Рукописные схемы и живая доска: свободные фигуры, стрелки, текст, картинки.',
    strong: ['концепты и связи', 'правки руками', 'экспорт PNG/SVG'],
    weak: ['точные архитектурные схемы', 'версионирование JSON'],
  },
  {
    id: 'mermaid', group: 'diagrams', name: 'Mermaid', tag: 'текст → схема',
    summary: 'Схема живёт в Markdown: flowchart, sequence, class, state, ER, Gantt.',
    strong: ['diff и ревью', 'документация', 'быстрый старт'],
    weak: ['типографика', 'сложные layout-ы'],
  },
  {
    id: 'd2', group: 'diagrams', name: 'D2', tag: 'декларативная схема',
    summary: 'Современный синтаксис и аккуратный авто-layout для архитектуры и потоков.',
    strong: ['архитектура', 'sequence и ER', 'красиво по умолчанию'],
    weak: ['отдельный CLI', 'больше весит'],
  },
  {
    id: 'tldraw', group: 'diagrams', name: 'tldraw', tag: 'React-канвас',
    summary: 'Полноценная доска в React: фигуры, рисование, стрелки, текст, изображения.',
    strong: ['студент работает руками', 'кастомные фигуры', 'LMS-интерактив'],
    weak: ['production-лицензия', 'это редактор, а не генератор'],
  },
  {
    id: 'react-flow', group: 'diagrams', name: 'React Flow', tag: 'интерактивный граф',
    summary: 'Узлы и связи с зумом, drag, minimap и собственными компонентами.',
    strong: ['архитектура курса', 'клики и состояния', 'LMS-навигация'],
    weak: ['статические картинки', 'сложные layout-алгоритмы'],
  },
  {
    id: 'recharts', group: 'charts', name: 'Recharts', tag: 'графики',
    summary: 'Привычные React-графики: bar, line, area, pie, radar, composed.',
    strong: ['быстрый старт', 'адаптивность', 'учебные дашборды'],
    weak: ['нестандартные формы', 'очень большие данные'],
  },
  {
    id: 'nivo', group: 'charts', name: 'Nivo', tag: 'графики',
    summary: 'Красивые значения по умолчанию: bar, line, pie, heatmap, treemap.',
    strong: ['презентации', 'темы и анимации', 'много типов'],
    weak: ['размер бандла', 'сложнее кастомизация'],
  },
  {
    id: 'visx', group: 'charts', name: 'Visx', tag: 'графики',
    summary: 'D3-примитивы в React: полный контроль над формой и аннотациями.',
    strong: ['нестандартные графики', 'аннотации', 'дизайн'],
    weak: ['много кода', 'нет готовых «из коробки»'],
  },
  {
    id: 'echarts', group: 'charts', name: 'ECharts', tag: 'графики',
    summary: 'Canvas-графики: graph, gauge, candlestick, карты и большие наборы.',
    strong: ['много данных', 'зум и подсказки', 'экзотические типы'],
    weak: ['тяжёлый рантайм', 'императивные опции'],
  },
  {
    id: 'd3', group: 'charts', name: 'D3', tag: 'графики',
    summary: 'Полный контроль: force-граф, переходы, оси, шкалы, SVG.',
    strong: ['кастом', 'анимация данных', 'научные графики'],
    weak: ['порог входа', 'ручная работа'],
  },
  {
    id: 'plot', group: 'charts', name: 'Observable Plot', tag: 'графики',
    summary: 'Исследовательские графики одной строкой: facets, regression, marks.',
    strong: ['анализ данных', 'фасеты', 'быстрые гипотезы'],
    weak: ['продуктовый UI', 'тонкая настройка'],
  },
  {
    id: 'motion', group: 'animation', name: 'Motion', tag: 'React-анимация',
    summary: 'Layout-анимации, жесты, появление, SVG path и переходы состояний.',
    strong: ['UI-анимация', 'жесты', 'маленький API'],
    weak: ['видео-рендер', 'сложные таймлайны'],
  },
  {
    id: 'gsap', group: 'animation', name: 'GSAP', tag: 'таймлайн',
    summary: 'Точная хореография DOM и SVG: таймлайны, stagger, play/pause.',
    strong: ['сложные сцены', 'SVG', 'контроль времени'],
    weak: ['лицензия плагинов', 'императивность'],
  },
  {
    id: 'lottie', group: 'animation', name: 'Lottie', tag: 'After Effects → JSON',
    summary: 'Готовая анимация из JSON: циклы, иконки, загрузка, декор.',
    strong: ['декор', 'иконки', 'кроссплатформенность'],
    weak: ['не для схем', 'нужен дизайнер'],
  },
  {
    id: 'rive', group: 'animation', name: 'Rive', tag: 'интерактивная анимация',
    summary: 'Состояния и ввод: один файл для web и mobile, реакция на действия.',
    strong: ['интерактив', 'state machine', 'мобильные'],
    weak: ['нужен Rive-редактор', 'свой .riv'],
  },
  {
    id: 'r3f', group: 'canvas', name: 'react-three-fiber', tag: '3D',
    summary: 'Three.js как React: сцены, материалы, свет, orbit-камера.',
    strong: ['3D-метафоры', 'объём и память', 'интерактив'],
    weak: ['вес', 'редко нужно в курсе'],
  },
  {
    id: 'pixi', group: 'canvas', name: 'PixiJS', tag: '2D Canvas',
    summary: 'Быстрая 2D-сцена: частицы, фильтры, тысячи объектов.',
    strong: ['частицы', 'фильтры', 'производительность'],
    weak: ['схемы', 'доступность'],
  },
  {
    id: 'konva', group: 'canvas', name: 'Konva', tag: '2D-сцена',
    summary: 'Фигуры и текст на canvas: drag, transform, слои, hit-тесты.',
    strong: ['редакторы', 'drag-and-drop', 'схемы'],
    weak: ['верстка текста', 'доступность'],
  },
  {
    id: 'remotion', group: 'video', name: 'Remotion', tag: 'React → MP4',
    summary: 'Видео из React-компонентов: тайминг, CSS, озвучка, Player.',
    strong: ['озвученные ролики', 'React-код', 'автоматизация'],
    weak: ['рендер', 'вес'],
  },
  {
    id: 'motion-canvas', group: 'video', name: 'Motion Canvas', tag: 'техническое видео',
    summary: 'Векторные explainer-сцены: генераторы, синхронизация с голосом.',
    strong: ['технические explainer', 'точная анимация', 'редактор'],
    weak: ['отдельный проект', 'CLI-рендер'],
  },
  {
    id: 'manim', group: 'video', name: 'Manim', tag: 'математика',
    summary: 'Точные геометрические построения, формулы, алгоритмы.',
    strong: ['математика', 'алгоритмы', 'научная наглядность'],
    weak: ['Python-порог', 'не для UI'],
  },
  {
    id: 'spectacle', group: 'presentation', name: 'Spectacle', tag: 'React-презентация',
    summary: 'Слайды как React-компоненты: тема, прогресс, анимации, экспорт.',
    strong: ['React-стек', 'кастомные слайды', 'живые демо'],
    weak: ['свой роутинг', 'нет Markdown из коробки'],
  },
  {
    id: 'reveal', group: 'presentation', name: 'Reveal.js React', tag: 'React-презентация',
    summary: 'Проверенный Reveal.js с React-обёрткой: PDF, заметки, плагины.',
    strong: ['PDF и заметки', 'экосистема', 'уже используется в курсе'],
    weak: ['React-обёртка тоньше', 'стили вручную'],
  },
  {
    id: 'slidev', group: 'presentation', name: 'Slidev', tag: 'Markdown-презентация',
    summary: 'Markdown + Vue: быстрые технические слайды, код и темы.',
    strong: ['Markdown', 'код и подсветка', 'быстрый старт'],
    weak: ['Vue, не React', 'свой рантайм'],
  },
  {
    id: 'mdx-deck', group: 'presentation', name: 'MDX Deck', tag: 'MDX-презентация',
    summary: 'MDX-слайды: Markdown и React-компоненты в одном файле.',
    strong: ['MDX', 'компоненты', 'простота'],
    weak: ['проект давно не развивается', 'мало готовых тем'],
  },
  {
    id: 'react-pdf', group: 'presentation', name: 'React-PDF', tag: 'PDF из React',
    summary: 'PDF-документы и раздатки из React-компонентов, а не слайды.',
    strong: ['PDF-раздатки', 'печать', 'автоматизация'],
    weak: ['не презентация', 'ограниченный CSS'],
  },
];

export const groups = [
  { id: 'diagrams', title: 'Схемы и доски', lead: 'От текстовой схемы до живой доски: что выбрать для конспекта, слайда и LMS.' },
  { id: 'charts', title: 'Графики', lead: 'Одни данные — разные инструменты. Смотрите на тип графика, интерактив и цену поддержки.' },
  { id: 'animation', title: 'Анимации', lead: 'Где движение объясняет процесс, а где превращается в декор.' },
  { id: 'canvas', title: 'Canvas и 3D', lead: 'Интерактивные сцены и пространственные метафоры: когда они действительно нужны.' },
  { id: 'video', title: 'Видео', lead: 'Записанный explainer vs живая схема: три подхода к движению.' },
  { id: 'presentation', title: 'Презентации', lead: 'React- и Markdown-инструменты для слайдов, PDF и раздаток.' },
];

export const toolById = Object.fromEntries(tools.map((tool) => [tool.id, tool]));
