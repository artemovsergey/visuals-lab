# Visual Lab: каталог инструментов визуализации

Один учебный материал — «Стоимость типов `int`, `long`, `double`, `decimal`» — и **26 отдельных страниц**: 21 инструмент визуала и 5 форматов презентаций. У каждого инструмента 2–5 разных демонстраций, код, сильные стороны и ограничения. Плюс страница **«Практики и 5 комбинаций»**: реальные артефакты лекции и практики, собранные пятью разными стеками.

Данные: реальный benchmark .NET 10 Release, 20 млн операций.

**Открыть:** https://artemovsergey.github.io/visuals-lab/

**Практики и сравнение комбинаций:** https://artemovsergey.github.io/visuals-lab/#/lab

## Как устроено

- главная — каталог с поиском и группировкой;
- каждый инструмент — отдельный маршрут `#/tool/<id>`;
- страницы грузятся по требованию: каталог не тянет все библиотеки сразу;
- у тяжёлых сцен есть живое демо, код и пояснение, где инструмент оправдан.

## Разделы

- **Схемы и доски:** Excalidraw, Mermaid, D2, tldraw, React Flow;
- **Графики:** Recharts, Nivo, Visx, ECharts, D3, Observable Plot;
- **Анимации:** Motion, GSAP, Lottie, Rive;
- **Canvas и 3D:** react-three-fiber, PixiJS, Konva;
- **Видео:** Remotion, Motion Canvas, Manim;
- **Презентации:** Spectacle, Reveal.js React, Slidev, MDX Deck, React-PDF.

Spectacle открывается как живая React-дека на весь экран; основная страница показывает её слайды и кнопку запуска. Reveal встроен как реальная колода курса МДК 01.04.

Подробный разбор — в [REPORT.md](REPORT.md), мобильный путь — в [MOBILE.md](MOBILE.md).

## Запуск

```bash
npm install --legacy-peer-deps
npm run dev
npm run build
```

Сборка публикуется на GitHub Pages workflow `.github/workflows/pages.yml`.

## Ограничения

- tldraw в production требует лицензию;
- Rive использует публичный demo-файл, а не данные курса;
- Slidev и MDX Deck показаны как сравнение форматов, а не как живые сборки;
- общий бандл остаётся тяжёлым: 26 библиотек в одном проекте, даже с lazy-загрузкой.
