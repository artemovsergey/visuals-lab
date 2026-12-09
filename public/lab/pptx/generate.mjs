import pptxgen from 'pptxgenjs';

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_16x9';
pptx.author = 'Visual Lab';
pptx.subject = 'Стоимость типов int, long, double, decimal';
pptx.title = 'Пять типов — одна цена';
pptx.company = 'Visual Lab';
pptx.lang = 'ru-RU';
pptx.theme = {
  headFontFace: 'Aptos Display',
  bodyFontFace: 'Aptos',
  lang: 'ru-RU',
};

const C = {
  ink: '0F2740',
  muted: '64748B',
  paper: 'F8FAFC',
  white: 'FFFFFF',
  teal: '14B8A6',
  amber: 'F59E0B',
  red: 'DC2626',
  blue: '2563EB',
  line: 'CBD5E1',
};
const SHADOW = { type: 'outer', color: '0F2740', blur: 2, offset: 1, angle: 45, opacity: 0.12 };

function footer(slide, n) {
  slide.addText('Visual Lab · тестовая лекция · .NET 10 Release', {
    x: 0.55, y: 5.18, w: 6.5, h: 0.22, fontSize: 9, color: C.muted, fontFace: 'Aptos',
  });
  slide.addText(`${n} / 6`, {
    x: 8.9, y: 5.18, w: 0.55, h: 0.22, fontSize: 9, color: C.muted, align: 'right', fontFace: 'Aptos',
  });
}

function titleSlide() {
  const s = pptx.addSlide();
  s.background = { color: C.ink };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.18, h: 5.625, fill: { color: C.teal }, line: { color: C.teal } });
  s.addText('VISUAL LAB · ТЕСТОВАЯ ЛЕКЦИЯ', {
    x: 0.65, y: 0.55, w: 8.5, h: 0.3, fontSize: 11, bold: true, color: C.teal, charSpacing: 1.2,
  });
  s.addText('Пять типов — одна цена', {
    x: 0.65, y: 1.15, w: 8.6, h: 0.9, fontSize: 42, bold: true, color: C.white, fontFace: 'Aptos Display',
  });
  s.addText('int, long, double, decimal в C#: что выбрать и чем это грозит', {
    x: 0.65, y: 2.12, w: 8.4, h: 0.65, fontSize: 19, color: 'CBD5E1',
  });
  s.addText('МДК 01.04 · Системное программирование · ИБ-243', {
    x: 0.65, y: 3.35, w: 8.4, h: 0.3, fontSize: 12, color: '94A3B8',
  });
  s.addText('20 млн операций · реальный benchmark .NET 10 Release', {
    x: 0.65, y: 3.7, w: 8.4, h: 0.3, fontSize: 12, color: '94A3B8',
  });
  s.addText('2 часа · ПК 1.2 / ОК 2', {
    x: 0.65, y: 4.75, w: 4, h: 0.3, fontSize: 11, color: C.teal, bold: true,
  });
}

function integerSlide() {
  const s = pptx.addSlide();
  s.background = { color: C.paper };
  s.addText('int и long: быстрые, но с границей', {
    x: 0.55, y: 0.38, w: 8.9, h: 0.55, fontSize: 28, bold: true, color: C.ink, fontFace: 'Aptos Display',
  });
  s.addText('Целые числа помещаются в регистр и считаются за наносекунды', {
    x: 0.57, y: 0.98, w: 8.8, h: 0.3, fontSize: 13, color: C.muted,
  });

  const rows = [
    [
      { text: 'Тип', options: { bold: true, color: C.white, fill: { color: C.ink } } },
      { text: 'Размер', options: { bold: true, color: C.white, fill: { color: C.ink } } },
      { text: 'Диапазон', options: { bold: true, color: C.white, fill: { color: C.ink } } },
      { text: 'Время', options: { bold: true, color: C.white, fill: { color: C.ink } } },
    ],
    ['int', '32 бита', '−2 147 483 648 … 2 147 483 647', '2,27 нс'],
    ['long', '64 бита', '≈ ±9,22 × 10¹⁸', '2,16 нс'],
  ];
  s.addTable(rows, {
    x: 0.6, y: 1.5, w: 8.7, h: 1.25,
    colW: [1.0, 1.15, 4.45, 1.1],
    border: { type: 'solid', color: C.line, pt: 1 },
    fill: { color: C.white },
    fontSize: 13,
    color: C.ink,
    align: 'left',
    valign: 'middle',
    margin: 0.08,
    rowH: 0.4,
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 3.0, w: 4.05, h: 1.55, fill: { color: C.white }, line: { color: C.line }, rectRadius: 0.06, shadow: SHADOW,
  });
  s.addText('Переполнение', { x: 0.8, y: 3.15, w: 3.6, h: 0.28, fontSize: 14, bold: true, color: C.red });
  s.addText('int.MaxValue + 1 заворачивается в −2 147 483 648.\nchecked превращает это в OverflowException.', {
    x: 0.8, y: 3.45, w: 3.55, h: 0.9, fontSize: 12, color: C.ink, breakLine: false, fit: 'shrink',
  });
  s.addShape(pptx.ShapeType.roundRect, {
    x: 4.85, y: 3.0, w: 4.45, h: 1.55, fill: { color: C.white }, line: { color: C.line }, rectRadius: 0.06, shadow: SHADOW,
  });
  s.addText('Когда брать long', { x: 5.05, y: 3.15, w: 4.0, h: 0.28, fontSize: 14, bold: true, color: C.blue });
  s.addText('Счётчики, id, объёмы данных и всё, что может перерасти 2,1 млрд. Цена — те же наносекунды.', {
    x: 5.05, y: 3.45, w: 4.0, h: 0.9, fontSize: 12, color: C.ink, fit: 'shrink',
  });
  footer(s, 2);
}

function decimalSlide() {
  const s = pptx.addSlide();
  s.background = { color: C.paper };
  s.addText('double против decimal', {
    x: 0.55, y: 0.38, w: 9.0, h: 0.55, fontSize: 28, bold: true, color: C.ink, fontFace: 'Aptos Display',
  });
  s.addText('Дробная часть — это не «просто число», а выбор представления', {
    x: 0.57, y: 0.98, w: 8.8, h: 0.3, fontSize: 13, color: C.muted,
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.5, w: 4.15, h: 2.75, fill: { color: 'EFF6FF' }, line: { color: '93C5FD' }, rectRadius: 0.06,
  });
  s.addText('double', { x: 0.82, y: 1.65, w: 3.7, h: 0.35, fontSize: 20, bold: true, color: C.blue });
  s.addText('IEEE 754 · 64 бита', { x: 0.82, y: 2.02, w: 3.7, h: 0.25, fontSize: 11, color: C.muted });
  s.addText('0.1 + 0.2 =\n0.30000000000000004', {
    x: 0.82, y: 2.38, w: 3.7, h: 0.72, fontSize: 16, color: C.ink, fontFace: 'Consolas', breakLine: false,
  });
  s.addText('Быстро. Подходит для физики, графики, измерений. Не подходит для денег.', {
    x: 0.82, y: 3.28, w: 3.65, h: 0.72, fontSize: 11, color: C.ink, fit: 'shrink',
  });

  s.addShape(pptx.ShapeType.roundRect, {
    x: 5.0, y: 1.5, w: 4.35, h: 2.75, fill: { color: 'FFFBEB' }, line: { color: 'FCD34D' }, rectRadius: 0.06,
  });
  s.addText('decimal', { x: 5.22, y: 1.65, w: 3.9, h: 0.35, fontSize: 20, bold: true, color: C.amber });
  s.addText('128 бит · десятичная арифметика', { x: 5.22, y: 2.02, w: 3.9, h: 0.25, fontSize: 11, color: C.muted });
  s.addText('0.1m + 0.2m = 0.3', {
    x: 5.22, y: 2.38, w: 3.9, h: 0.45, fontSize: 16, color: C.ink, fontFace: 'Consolas',
  });
  s.addText('Точно для денег и налогов. Медленнее: 13,38 нс против 2,81 нс у double.', {
    x: 5.22, y: 3.0, w: 3.9, h: 0.8, fontSize: 11, color: C.ink, fit: 'shrink',
  });
  s.addText('Правило: сумма в валюте — decimal; координата или научное измерение — double.', {
    x: 0.62, y: 4.55, w: 8.7, h: 0.4, fontSize: 12, bold: true, color: C.ink,
  });
  footer(s, 3);
}

function chartSlide() {
  const s = pptx.addSlide();
  s.background = { color: C.paper };
  s.addText('Цена точности: 20 млн операций', {
    x: 0.55, y: 0.38, w: 8.9, h: 0.55, fontSize: 28, bold: true, color: C.ink, fontFace: 'Aptos Display',
  });
  s.addText('Наносекунды на операцию, меньше — лучше. Реальный benchmark .NET 10 Release.', {
    x: 0.57, y: 0.98, w: 8.8, h: 0.3, fontSize: 13, color: C.muted,
  });
  s.addChart(
    pptx.ChartType.bar,
    [{ name: 'нс на операцию', labels: ['int', 'long', 'double', 'decimal'], values: [2.27, 2.16, 2.81, 13.38] }],
    {
      x: 0.6, y: 1.45, w: 6.0, h: 3.55,
      barDir: 'col',
      chartColors: [C.teal],
      showValue: true,
      dataLabelColor: C.ink,
      dataLabelFontSize: 11,
      dataLabelPosition: 'outEnd',
      dataLabelFormatCode: '0.00',
      valAxisMaxVal: 16,
      valAxisMajorUnit: 4,
      valAxisLabelFormatCode: '0" нс"',
      catAxisLabelColor: C.ink,
      valAxisLabelColor: C.muted,
      catAxisLabelFontSize: 12,
      valAxisLabelFontSize: 10,
      showLegend: false,
      showTitle: false,
      plotArea: { fill: { color: C.paper } },
      chartArea: { fill: { color: C.paper } },
      border: { color: C.paper },
    },
  );
  s.addShape(pptx.ShapeType.roundRect, {
    x: 6.9, y: 1.55, w: 2.45, h: 3.2, fill: { color: C.ink }, line: { color: C.ink }, rectRadius: 0.06,
  });
  s.addText('decimal', { x: 7.1, y: 1.75, w: 2.0, h: 0.3, fontSize: 14, bold: true, color: C.teal });
  s.addText('13,38', { x: 7.1, y: 2.05, w: 2.0, h: 0.55, fontSize: 28, bold: true, color: C.white });
  s.addText('нс на операцию', { x: 7.1, y: 2.58, w: 2.0, h: 0.25, fontSize: 11, color: C.teal });
  s.addText('в 6 раз медленнее double', { x: 7.1, y: 2.85, w: 2.0, h: 0.5, fontSize: 11, color: 'CBD5E1' });
  s.addText('Но ошибка в деньгах стоит дороже шести наносекунд.', {
    x: 7.1, y: 3.35, w: 2.0, h: 0.9, fontSize: 12, color: C.white, bold: true,
  });
  footer(s, 4);
}

function ruleSlide() {
  const s = pptx.addSlide();
  s.background = { color: C.paper };
  s.addText('Выбирай по смыслу, не по размеру', {
    x: 0.55, y: 0.38, w: 8.9, h: 0.55, fontSize: 28, bold: true, color: C.ink, fontFace: 'Aptos Display',
  });
  const cards = [
    ['Целые счётчики', 'int', 'Пока уверены в диапазоне', C.teal],
    ['Большие счётчики', 'long', 'id, объёмы, время', C.blue],
    ['Деньги и налоги', 'decimal', 'Точность важнее скорости', C.amber],
    ['Измерения', 'double', 'Физика, графика, приближение', '7C3AED'],
  ];
  cards.forEach(([title, type, note, color], i) => {
    const x = 0.6 + (i % 2) * 4.55;
    const y = 1.35 + Math.floor(i / 2) * 1.65;
    s.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 4.15, h: 1.4, fill: { color: C.white }, line: { color: C.line }, rectRadius: 0.06, shadow: SHADOW,
    });
    s.addShape(pptx.ShapeType.rect, { x, y, w: 0.09, h: 1.4, fill: { color }, line: { color } });
    s.addText(title, { x: x + 0.25, y: y + 0.13, w: 3.7, h: 0.25, fontSize: 12, color: C.muted });
    s.addText(type, { x: x + 0.25, y: y + 0.38, w: 3.7, h: 0.35, fontSize: 20, bold: true, color, fontFace: 'Consolas' });
    s.addText(note, { x: x + 0.25, y: y + 0.78, w: 3.7, h: 0.4, fontSize: 11, color: C.ink });
  });
  s.addText('Ошибка выбора проявляется не в тестах, а в счетах и просадках.', {
    x: 0.6, y: 4.7, w: 8.7, h: 0.3, fontSize: 12, italic: true, color: C.muted,
  });
  footer(s, 5);
}

function practiceSlide() {
  const s = pptx.addSlide();
  s.background = { color: C.ink };
  s.addText('Практика: выбери тип', {
    x: 0.65, y: 0.5, w: 8.7, h: 0.6, fontSize: 30, bold: true, color: C.white, fontFace: 'Aptos Display',
  });
  s.addText('Для каждой строки назови тип и объясни выбор одним предложением.', {
    x: 0.67, y: 1.15, w: 8.5, h: 0.35, fontSize: 13, color: 'CBD5E1',
  });
  const items = [
    ['Цена товара и налог 20%', 'decimal'],
    ['Количество студентов в группе', 'int'],
    ['Номер банковской транзакции', 'long'],
    ['Результат 0.1 + 0.2 в физике', 'double'],
    ['Зарплата сотрудника за месяц', 'decimal'],
  ];
  items.forEach(([q, hint], i) => {
    const y = 1.75 + i * 0.62;
    s.addText(`${i + 1}. ${q}`, { x: 0.75, y, w: 6.4, h: 0.35, fontSize: 14, color: C.white });
    s.addText(hint, { x: 7.4, y, w: 1.7, h: 0.35, fontSize: 13, bold: true, color: C.teal, align: 'right' });
  });
  s.addText('Критерий: не «какой тип больше», а «что произойдёт с данными».', {
    x: 0.67, y: 4.95, w: 8.6, h: 0.3, fontSize: 11, italic: true, color: '94A3B8',
  });
  footer(s, 6);
}

titleSlide();
integerSlide();
decimalSlide();
chartSlide();
ruleSlide();
practiceSlide();

await pptx.writeFile({ fileName: 'public/lab/pptx/deck.pptx' });
console.log('PPTX: public/lab/pptx/deck.pptx');
