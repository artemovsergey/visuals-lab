import React from 'react';

const tools = [
  { name: 'Mermaid', layer: 'Схемы', result: 'Дерево решений «что хранит переменная?», PNG 1488×1590', verdict: 'Оставить', license: 'MIT', status: 'tested' },
  { name: 'D2', layer: 'Схемы', result: 'Дерево типов, PNG 1600×2373; CLI v0.10.1', verdict: 'Оставить', license: 'MPL-2.0', status: 'tested' },
  { name: 'Marp', layer: 'Слайды', result: '6 слайдов, PDF 960×540', verdict: 'Fallback', license: 'MIT', status: 'tested' },
  { name: 'Slidev', layer: 'Слайды', result: '6 слайдов, PDF 735×414; MCP и PPTX', verdict: 'Оставить', license: 'MIT', status: 'tested' },
  { name: 'Excalidraw', layer: 'Доска', result: '14 кадров, PNG/SVG; CLI check — 0 issues', verdict: 'Оставить', license: 'MIT', status: 'tested' },
  { name: 'Reveal.js', layer: 'HTML-колода', result: 'Снимок реальной колоды курса, 14 слайдов', verdict: 'Оставить', license: 'MIT', status: 'tested' },
  { name: 'PptxGenJS', layer: 'PPTX', result: '6 редактируемых слайдов, native shapes + chart', verdict: 'Оставить', license: 'MIT', status: 'tested' },
  { name: 'Typst', layer: 'Печать', result: 'Конспект A4 на 2 страницы', verdict: 'Оставить', license: 'Apache-2.0', status: 'tested' },
  { name: 'Playwright', layer: 'Скриншоты', result: 'Тренажёр 1440×1000: 4/4 и 3/4', verdict: 'Оставить', license: 'Apache-2.0', status: 'tested' },
  { name: 'LibreOffice', layer: 'Конвертация', result: 'PPTX → PDF → PNG, 6 страниц', verdict: 'Оставить', license: 'MPL-2.0', status: 'tested' },
  { name: '@excalidraw/cli', layer: 'Проверка', result: 'check: 0 перекрытий и обрезаний', verdict: 'Оставить', license: 'MIT', status: 'tested' },
  { name: 'TALA', layer: 'D2 layout', result: 'Не запускали', verdict: 'Не брать', license: 'closed, paid', status: 'rejected' },
  { name: 'tldraw', layer: 'Canvas', result: 'Не запускали в проде', verdict: 'Не брать', license: 'production license', status: 'rejected' },
  { name: 'SchemaCrawler', layer: 'ERD', result: 'Не запускали', verdict: 'Не брать', license: 'NOASSERTION', status: 'rejected' },
  { name: 'CloudBeaver', layer: 'БД', result: 'Не на лекции про типы', verdict: 'Позже', license: 'Apache-2.0', status: 'deferred' },
  { name: 'tbls', layer: 'ERD', result: 'Не на лекции про типы', verdict: 'Позже', license: 'MIT', status: 'deferred' },
  { name: 'Aspire Dashboard', layer: '.NET', result: 'Не на лекции про типы', verdict: 'Позже', license: 'MIT', status: 'deferred' },
  { name: 'Maestro', layer: 'Мобильное', result: 'Нет мобильного стенда', verdict: 'Позже', license: 'Apache-2.0', status: 'deferred' },
  { name: 'VHS', layer: 'Терминал', result: 'Нет в PATH', verdict: 'Позже', license: 'MIT', status: 'deferred' },
  { name: 'freeze', layer: 'Терминал', result: 'Нет в PATH', verdict: 'Позже', license: 'MIT', status: 'deferred' },
  { name: 'diagram-design', layer: 'Схемы', result: 'Не запускали', verdict: 'Кандидат', license: 'MIT', status: 'candidate' },
  { name: 'ppt-master', layer: 'PPTX', result: 'Не запускали', verdict: 'Кандидат', license: 'MIT', status: 'candidate' },
  { name: 'beautiful-mermaid-cli', layer: 'Схемы', result: 'Не запускали', verdict: 'Кандидат', license: 'MIT', status: 'candidate' },
  { name: 'PlantUML', layer: 'UML', result: 'Не запускали', verdict: 'Позже', license: 'LGPL/MIT', status: 'deferred' },
  { name: 'Graphviz', layer: 'Графы', result: 'Не запускали', verdict: 'Позже', license: 'EPL-1.0', status: 'deferred' },
  { name: 'Kroki', layer: 'Шлюз схем', result: 'Не запускали', verdict: 'Позже', license: 'MIT', status: 'deferred' },
  { name: 'OpenPencil', layer: 'Дизайн', result: 'Не запускали', verdict: 'Кандидат', license: 'MIT', status: 'candidate' },
  { name: 'Penpot MCP', layer: 'Дизайн', result: 'Не запускали', verdict: 'Позже', license: 'MPL-2.0', status: 'deferred' },
  { name: 'Remotion', layer: 'Видео', result: 'Не запускали', verdict: 'Позже', license: 'source-available', status: 'deferred' },
  { name: 'Manim', layer: 'Видео', result: 'Не запускали', verdict: 'Позже', license: 'MIT', status: 'deferred' },
];

const combos = [
  {
    id: 'a',
    label: 'A',
    title: 'Дешёвый детерминированный низ',
    stack: ['Mermaid', 'Marp', 'Playwright'],
    tag: 'слабые модели',
    accent: '#0ea5e9',
    summary: 'Минимум зависимостей: схема текстом, слайды Markdown, проверка браузером. Хорошо для черновика и массовой генерации.',
    lecture: 'Дерево решений «Что хранит переменная?»: целое → int/long, дробное → double/decimal. Внизу — цена операции.',
    practice: 'HTML-тренажёр: цена 1 999,99 ₽, 0.1 + 0.2, количество студентов, номер транзакции. Четыре варианта ответа и разбор.',
    images: [
      { src: './lab/mermaid/lecture.png', alt: 'Схема Mermaid', caption: 'Mermaid: 1488×1590' },
      { src: './lab/marp/slide-4.png', alt: 'Слайд Marp', caption: 'Marp: PDF 960×540' },
      { src: './lab/playwright/practice.png', alt: 'Практика Playwright', caption: 'Playwright: 4/4' },
    ],
    links: [
      { href: './lab/marp/slides.pdf', label: 'PDF Marp' },
      { href: './lab/playwright/practice.html', label: 'Тренажёр' },
    ],
    scores: { quality: 3, visual: 2, repro: 5 },
    verdict: 'Брать как дешёвый черновик и для слабых моделей. Marp даёт PDF, но редактируемый PPTX — только картинками.',
    pros: ['Markdown и diff', 'PDF за минуту', 'Нет Node-сборки слайдов'],
    cons: ['Скромная типографика', 'Нет editable PPTX', 'Chromium для mmdc'],
  },
  {
    id: 'b',
    label: 'B',
    title: 'Красивый средний слой',
    stack: ['D2', 'Slidev', 'Playwright'],
    tag: 'средние и сильные',
    accent: '#14b8a6',
    summary: 'D2 даёт аккуратный layout, Slidev — живые слайды с кодом и Shiki. Хороший баланс качества и цены.',
    lecture: 'Та же тема, но схема D2 чище: вопрос → целые/дробные → четыре листа. Slidev показывает код и карточки.',
    practice: 'Тот же Playwright-тренажёр; в Slidev есть отдельный слайд с заданием и ответами.',
    images: [
      { src: './lab/d2/lecture.png', alt: 'Схема D2', caption: 'D2: 1600×2373' },
      { src: './lab/slidev/slide-4.png', alt: 'Слайд Slidev', caption: 'Slidev: PDF 735×414' },
      { src: './lab/playwright/practice-error.png', alt: 'Практика с ошибкой', caption: 'Playwright: 3/4 + разбор' },
    ],
    links: [
      { href: './lab/slidev/slides.pdf', label: 'PDF Slidev' },
      { href: './lab/playwright/practice.html', label: 'Тренажёр' },
    ],
    scores: { quality: 4, visual: 4, repro: 4 },
    verdict: 'Брать для лекций, если есть Node 22+ и Chromium. D2 требует отдельный CLI, Slidev — Playwright для экспорта.',
    pros: ['D2 красивее Mermaid', 'Slidev: код, Shiki, PPTX', 'MCP и PDF/PNG'],
    cons: ['Два CLI', 'Экспорт зависит от Chromium', 'Больше веса'],
  },
  {
    id: 'c',
    label: 'C',
    title: 'Визуальная доска',
    stack: ['Excalidraw', 'Reveal.js', '@excalidraw/cli'],
    tag: 'сильные модели',
    accent: '#f59e0b',
    summary: 'Самый «человеческий» вариант: доска 14 кадров, HTML-колода и машинная проверка геометрии.',
    lecture: 'Доска курса 1-l1: 14 кадров 1600×900, схемы pipeline и value/reference, крупный текст.',
    practice: 'Та же практика с Playwright; дополнительно `excalidraw check` проверяет вылезающий текст и стрелки.',
    images: [
      { src: './static/excalidraw.png', alt: 'Доска Excalidraw', caption: 'Excalidraw: кадр доски' },
      { src: './lab/reveal/reveal.png', alt: 'Колода Reveal', caption: 'Reveal: 14 слайдов' },
    ],
    links: [
      { href: './lab/excalidraw/board.excalidraw', label: 'Исходник доски' },
      { href: './lab/excalidraw/check.txt', label: 'check.txt' },
      { href: 'https://artemovsergey.github.io/mdk0104-ib243/presentations/1-l1/', label: 'Живая колода' },
    ],
    scores: { quality: 5, visual: 5, repro: 3 },
    verdict: 'Брать для визуальных лекций и доски-презентации. Дороже по ручной работе, но лучше всех смотрится; CLI-check обязателен.',
    pros: ['Лучший визуал', 'Живая доска', 'check: 0 issues'],
    cons: ['Много ручной работы', 'JSON доски тяжёлый', 'Reveal — веб-стек'],
  },
  {
    id: 'd',
    label: 'D',
    title: 'Формат колледжа',
    stack: ['Mermaid', 'PptxGenJS', 'Playwright'],
    tag: 'редактируемый PPTX',
    accent: '#8b5cf6',
    summary: 'Схема Mermaid + native PPTX: преподаватель открывает PowerPoint и правит текст, таблицы и график.',
    lecture: 'Шесть слайдов: титул, int/long, double/decimal, benchmark-график, правило выбора, практика.',
    practice: 'Playwright-тренажёр + слайд с четырьмя вопросами; ответы можно перенести в PPTX.',
    images: [
      { src: './lab/mermaid/lecture.png', alt: 'Схема Mermaid', caption: 'Mermaid: PNG' },
      { src: './lab/pptx/slide-4.png', alt: 'Слайд PPTX', caption: 'PPTX: native chart' },
      { src: './lab/playwright/practice.png', alt: 'Практика', caption: 'Playwright: 4/4' },
    ],
    links: [
      { href: './lab/pptx/deck.pptx', label: 'PPTX' },
      { href: './lab/pptx/deck.pdf', label: 'PDF' },
    ],
    scores: { quality: 4, visual: 3, repro: 4 },
    verdict: 'Брать, когда нужен редактируемый PPTX для преподавателя. PptxGenJS даёт shapes и chart, но код многословен.',
    pros: ['Native PPTX', 'Правит преподаватель', 'Chart и таблицы'],
    cons: ['Много кода', 'Нет auto-layout', 'LibreOffice для preview'],
  },
  {
    id: 'e',
    label: 'E',
    title: 'Печатный конспект',
    stack: ['D2', 'Typst', 'Playwright'],
    tag: 'методичка',
    accent: '#ef4444',
    summary: 'D2-схема и Typst-конспект A4: таблица, переполнение, 0.1 + 0.2, benchmark и практика.',
    lecture: 'Две страницы A4: типы и диапазоны, переполнение, точность, горизонтальные бары и задания.',
    practice: 'Четыре вопроса с ответами в Typst; Playwright-тренажёр — отдельно для самопроверки.',
    images: [
      { src: './lab/d2/lecture.png', alt: 'Схема D2', caption: 'D2: PNG' },
      { src: './lab/typst/page-2.png', alt: 'Страница Typst', caption: 'Typst: A4, 2 стр.' },
      { src: './lab/playwright/practice.png', alt: 'Практика', caption: 'Playwright: 4/4' },
    ],
    links: [
      { href: './lab/typst/lecture.pdf', label: 'PDF Typst' },
      { href: './lab/playwright/practice.html', label: 'Тренажёр' },
    ],
    scores: { quality: 4, visual: 3, repro: 5 },
    verdict: 'Брать для конспекта и методички, не для слайдов. Typst быстрый и детерминированный, но преподавателю непривычен.',
    pros: ['Быстрая компиляция', 'Векторный PDF', 'Хорош для печати'],
    cons: ['Не слайды', 'Свой синтаксис', 'Нужен Typst'],
  },
];

const statusLabel = {
  tested: 'прогнан',
  deferred: 'отложен',
  rejected: 'не берём',
  candidate: 'кандидат',
};

function Score({ label, value }) {
  return (
    <div className="lab-score">
      <span>{label}</span>
      <div className="lab-score-dots" aria-label={`${label}: ${value} из 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <i key={n} className={n <= value ? 'on' : ''} />
        ))}
      </div>
      <b>{value}/5</b>
    </div>
  );
}

export default function LabPage() {
  return (
    <div className="lab-page">
      <header className="lab-hero">
        <a className="back light" href="#/">← Все инструменты</a>
        <div className="lab-kicker">Visual Lab · практики, а не обзоры</div>
        <h1>Пять комбинаций,<br />один учебный материал</h1>
        <p>
          Мы не спорили о том, какой инструмент лучше, а собрали тестовую лекцию
          и практику пятью способами. Ниже — артефакты, оценки и вывод: что
          оставить в пайплайне, а что пока не готово.
        </p>
        <div className="lab-stats">
          <div><b>5</b><span>комбинаций</span></div>
          <div><b>11</b><span>инструментов прогнано</span></div>
          <div><b>30</b><span>в матрице</span></div>
          <div><b>0</b><span>ошибок в консоли</span></div>
        </div>
      </header>

      <section className="section">
        <h2>Карта инструментов</h2>
        <p className="section-lead">
          Прогнали только то, что относится к лекции про типы. Инструменты для БД,
          мобильного и видео отложены осознанно: на этом материале им нечего проверять.
        </p>
        <div className="lab-table-wrap">
          <table className="lab-table">
            <thead>
              <tr>
                <th>Инструмент</th>
                <th>Слой</th>
                <th>Что получилось</th>
                <th>Вердикт</th>
                <th>Лицензия</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool) => (
                <tr key={tool.name}>
                  <td><b>{tool.name}</b></td>
                  <td>{tool.layer}</td>
                  <td>{tool.result}</td>
                  <td><span className={`status ${tool.status}`}>{statusLabel[tool.status]}</span> {tool.verdict}</td>
                  <td className="mono">{tool.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="lab-legend">
          <span><i className="dot tested" /> прогнан</span>
          <span><i className="dot candidate" /> кандидат</span>
          <span><i className="dot deferred" /> отложен</span>
          <span><i className="dot rejected" /> не берём</span>
        </div>
      </section>

      <section className="section">
        <h2>Пять комбинаций</h2>
        <p className="section-lead">
          У всех одна тема и одна практика. Меняется только производственный
          стек — так видно, что именно добавляет качество, а что только вес.
        </p>
        <div className="lab-combos">
          {combos.map((combo) => (
            <article className="lab-combo" key={combo.id} style={{ '--combo': combo.accent }}>
              <div className="lab-combo-head">
                <div className="lab-letter">{combo.label}</div>
                <div>
                  <span className="lab-tag">{combo.tag}</span>
                  <h3>{combo.title}</h3>
                  <p className="lab-stack">{combo.stack.join(' + ')}</p>
                </div>
                <div className="lab-combo-scores">
                  <Score label="качество" value={combo.scores.quality} />
                  <Score label="визуал" value={combo.scores.visual} />
                  <Score label="воспроизводимость" value={combo.scores.repro} />
                </div>
              </div>

              <div className="lab-combo-body">
                <div className="lab-combo-text">
                  <p className="lab-summary">{combo.summary}</p>
                  <div className="lab-two">
                    <div>
                      <h4>Лекция</h4>
                      <p>{combo.lecture}</p>
                    </div>
                    <div>
                      <h4>Практика</h4>
                      <p>{combo.practice}</p>
                    </div>
                  </div>
                  <div className="lab-links">
                    {combo.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                  <div className="lab-proscons">
                    <div>
                      <h4>Сильно</h4>
                      <ul>{combo.pros.map((p) => <li key={p}>{p}</li>)}</ul>
                    </div>
                    <div>
                      <h4>Ограничения</h4>
                      <ul>{combo.cons.map((c) => <li key={c}>{c}</li>)}</ul>
                    </div>
                  </div>
                </div>

                <div className="lab-artifacts">
                  {combo.images.map((image) => (
                    <figure key={image.src}>
                      <img src={image.src} alt={image.alt} loading="lazy" />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <p className="lab-verdict"><b>Вывод:</b> {combo.verdict}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Сравнение</h2>
        <p className="section-lead">
          Оценка не «нравится / не нравится», а по тому, что важно для курса:
          качество результата, воспроизводимость и цена сопровождения.
        </p>
        <div className="lab-table-wrap">
          <table className="lab-table compare">
            <thead>
              <tr>
                <th>Комбинация</th>
                <th>Качество</th>
                <th>Визуал</th>
                <th>Воспроизводимость</th>
                <th>Сильная сторона</th>
                <th>Слабое место</th>
              </tr>
            </thead>
            <tbody>
              {combos.map((combo) => (
                <tr key={combo.id}>
                  <td><b>{combo.label}</b> · {combo.stack.join(' + ')}</td>
                  <td>{combo.scores.quality}/5</td>
                  <td>{combo.scores.visual}/5</td>
                  <td>{combo.scores.repro}/5</td>
                  <td>{combo.pros[0]}</td>
                  <td>{combo.cons[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section lab-final">
        <h2>Что берём в пайплайн</h2>
        <div className="lab-final-grid">
          <div className="lab-final-main">
            <h3>Основной маршрут</h3>
            <p><b>Mermaid или D2 → Slidev → Playwright → PDF/PPTX.</b> Это лучший баланс: схема остаётся текстом, слайды собираются из Markdown, практика проверяется браузером.</p>
            <p><b>PptxGenJS</b> — когда нужен редактируемый PPTX для преподавателя. <b>Typst</b> — когда нужен печатный конспект. <b>Excalidraw + Reveal</b> — когда лекция должна выглядеть как доска, а не как Markdown.</p>
            <p>Не тащим <b>TALA</b> (закрытая и платная), <b>tldraw</b> (production-лицензия) и <b>SchemaCrawler</b> (лицензия не MIT).</p>
          </div>
          <div className="lab-final-side">
            <h3>Что отложено</h3>
            <ul>
              <li><b>CloudBeaver, tbls</b> — когда в лекции появится БД.</li>
              <li><b>Aspire</b> — когда будет API и трассировка.</li>
              <li><b>Maestro</b> — когда будет мобильное приложение.</li>
              <li><b>VHS, freeze</b> — когда понадобятся терминальные демо.</li>
              <li><b>Remotion, Manim</b> — только для отдельных видео, не для каждого занятия.</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="catalog-footer">
        <p>Все артефакты — реальные файлы из `public/lab/`, а не макеты. Сборка: Mermaid CLI 12.2.0, D2 0.10.1, Marp 4.5.1, Slidev 53.2.1, Typst, PptxGenJS 4.0.1, Playwright.</p>
        <p><a href="#/">← Вернуться в каталог инструментов</a> · <a href="https://github.com/artemovsergey/visuals-lab" target="_blank" rel="noreferrer">Исходники</a></p>
      </footer>
    </div>
  );
}
