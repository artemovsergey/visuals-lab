# Visual Lab: сравнение инструментов визуализации

Один учебный материал — «Стоимость типов `int`, `long`, `double`, `decimal`» — и 21 инструмент на одной странице.

Данные: реальный benchmark .NET 10 Release, 20 млн операций.

**Открыть:** https://artemovsergey.github.io/visuals-lab/

## Разделы

- статические схемы: Excalidraw, Mermaid, D2, tldraw;
- графики: Recharts, Nivo, Visx, ECharts, D3, Observable Plot;
- анимации: Motion, GSAP, Lottie, Rive;
- canvas и 3D: React Flow, react-three-fiber, PixiJS, Konva;
- видео: Remotion, Motion Canvas, Manim.

Подробный разбор — в [REPORT.md](REPORT.md), мобильный путь — в [MOBILE.md](MOBILE.md).

## Запуск

```bash
npm install --legacy-peer-deps
npm run dev
npm run build
```

Сборка публикуется на GitHub Pages workflow `.github/workflows/pages.yml`.
