import {makeScene2D, Rect, Txt} from '@motion-canvas/2d';
import {createRef, all, waitFor} from '@motion-canvas/core';

const values = [
  {type: 'int', ns: 2.3, color: '#14B8A6'},
  {type: 'long', ns: 2.2, color: '#0EA5E9'},
  {type: 'double', ns: 2.8, color: '#F59E0B'},
  {type: 'decimal', ns: 13.4, color: '#EF4444'},
];
const max = 13.4;
const heights = values.map(v => 20 + 160 * (v.ns / max));

export default makeScene2D(function* (view) {
  view.fill('#F8FAFC');

  view.add(
    <Txt
      text="Сколько стоит тип"
      fill="#0F2740"
      fontSize={48}
      fontWeight={800}
      y={-290}
    />,
  );
  view.add(
    <Txt
      text="20 млн операций, .NET 10 Release, нс/оп"
      fill="#64748B"
      fontSize={26}
      y={-230}
    />,
  );

  const bars = values.map((v, i) => {
    const bar = createRef<Rect>();
    const h = heights[i];
    const x = -330 + i * 220;
    view.add(
      <Rect
        ref={bar}
        x={x}
        y={80}
        width={150}
        height={0}
        offset={[0, 1]}
        fill={v.color}
        radius={10}
      />,
    );
    view.add(
      <Txt text={v.type} fill="#0F2740" fontSize={28} x={x} y={115} />,
    );
    view.add(
      <Txt
        text={`${v.ns.toFixed(1)} нс`}
        fill="#0F2740"
        fontSize={24}
        x={x}
        y={80 - h - 25}
      />,
    );
    return bar;
  });

  yield* all(...bars.map((bar, i) => bar().height(heights[i], 0.8)));
  yield* waitFor(1);
  view.add(
    <Txt
      text="decimal медленнее в 6 раз: цена точности"
      fill="#64748B"
      fontSize={22}
      y={300}
    />,
  );
  yield* waitFor(1);
});
