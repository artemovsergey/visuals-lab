import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import * as LottieNS from 'lottie-react';
import lottieBars from '../lottie-bars.json';
import lottiePulse from '../lottie-pulse.json';
import { useRive } from '@rive-app/react-canvas';
import { colors } from '../data';
import {
  Code, Demo, DemoGrid, Note, ProsCons, Section, ToolHeader, Verdict,
} from '../ui';

const LottiePlayer = LottieNS.default?.default || LottieNS.default;

function MotionPage() {
  const [order, setOrder] = useState(['int', 'long', 'double', 'decimal']);
  const [hovered, setHovered] = useState(false);
  const shuffle = () => setOrder((items) => [...items].sort(() => Math.random() - 0.5));
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Motion', tag: 'React-анимация', summary: 'Layout-анимации, жесты, появление, SVG path и переходы состояний.', strong: ['UI-анимация', 'жесты', 'маленький API'], weak: ['видео-рендер', 'сложные таймлайны'] }} group={{ title: 'Анимации' }} />
      <Section title="Три разные анимации" lead="Motion работает с состоянием React: меняете порядок или наводите — компонент сам анимирует переход.">
        <DemoGrid>
          <Demo title="Layout: перестановка" caption="Нажмите «Перемешать»: карточки едут, а не прыгают.">
            <div className="motion-layout">
              {order.map((type) => (
                <motion.div key={type} layout className="motion-chip" transition={{ type: 'spring', stiffness: 350, damping: 30 }}>{type}</motion.div>
              ))}
            </div>
            <button className="button" onClick={shuffle}>Перемешать</button>
          </Demo>
          <Demo title="Жест: hover и tap" caption="Наведите и нажмите на карточку.">
            <motion.div
              className="motion-gesture"
              whileHover={{ scale: 1.06, rotate: 1 }}
              whileTap={{ scale: 0.94 }}
              onHoverStart={() => setHovered(true)}
              onHoverEnd={() => setHovered(false)}
            >
              <b>decimal</b>
              <span>{hovered ? '13,38 нс — hover' : 'наведите'}</span>
            </motion.div>
          </Demo>
        </DemoGrid>
        <Demo title="SVG path: рисуем маршрут" caption="Анимация strokeDashoffset — тот же приём, что в explainer-видео.">
          <svg viewBox="0 0 780 220" className="motion-svg">
            <motion.path
              d="M40 150 C 180 20, 300 210, 430 110 S 650 30, 740 120"
              fill="none" stroke={colors[0]} strokeWidth="5" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
            {[['Старт', 40, 180], ['Проверка', 430, 140], ['Публикация', 740, 150]].map(([label, x, y]) => (
              <g key={label}>
                <circle cx={x} cy={y} r="8" fill="#0f2740" />
                <text x={x} y={y + 26} textAnchor="middle" fontSize="13" fill="#475569">{label}</text>
              </g>
            ))}
          </svg>
        </Demo>
      </Section>
      <Code label="Layout + жест">{`<motion.div layout whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} />
<motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />`}</Code>
      <ProsCons tool={{ strong: ['UI-анимация', 'жесты', 'маленький API'], weak: ['видео-рендер', 'сложные таймлайны'] }} />
      <Verdict>Брать для интерфейса LMS: появление, переходы, drag, hover. Для записанного видео — Motion Canvas/Remotion.</Verdict>
    </div>
  );
}

function GsapPage() {
  const stageRef = useRef(null);
  const timelineRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const build = () => {
    if (!stageRef.current) return null;
    const boxes = stageRef.current.querySelectorAll('.gsap-box');
    const line = stageRef.current.querySelector('.gsap-line');
    const tl = gsap.timeline({ paused: true, onComplete: () => setPlaying(false) });
    tl.fromTo(boxes, { x: -30, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.14, duration: 0.4, ease: 'power2.out' })
      .fromTo(line, { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power1.inOut' }, 0.2)
      .to(boxes, { y: -8, stagger: 0.06, yoyo: true, repeat: 1, duration: 0.25 }, 0.7);
    timelineRef.current = tl;
    return tl;
  };
  const play = () => {
    const tl = timelineRef.current || build();
    tl?.restart();
    setPlaying(true);
  };
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'GSAP', tag: 'таймлайн', summary: 'Точная хореография DOM и SVG: таймлайны, stagger, play/pause.', strong: ['сложные сцены', 'SVG', 'контроль времени'], weak: ['лицензия плагинов', 'императивность'] }} group={{ title: 'Анимации' }} />
      <Section title="Таймлайн с управлением" lead="Одна кнопка запускает последовательность: карточки, линия, подпрыгивание. Это не CSS-transition, а управляемая сцена.">
        <Demo title="Сцена пайплайна" caption="Нажмите «Проиграть».">
          <div className="gsap-stage" ref={stageRef}>
            <div className="gsap-row">
              {['Источник', 'Агент', 'Ворота', 'Публикация'].map((label, i) => (
                <div className="gsap-box" key={label} style={{ borderColor: colors[i % colors.length] }}>{label}</div>
              ))}
            </div>
            <svg viewBox="0 0 760 90" className="gsap-svg">
              <path className="gsap-line" d="M30 45 H 250 L 300 20 H 500 L 550 45 H 730" fill="none" stroke={colors[0]} strokeWidth="4" strokeDasharray="600" strokeDashoffset="600" />
            </svg>
          </div>
          <button className="button" onClick={play} disabled={playing}>{playing ? 'Играет…' : 'Проиграть'}</button>
        </Demo>
      </Section>
      <Note>GSAP удобен для сложных сцен, но код императивный: состояние живёт в таймлайне, а не в React. Для простых появлений хватает Motion.</Note>
      <Code label="Таймлайн">{`const tl = gsap.timeline({ paused: true })
  .fromTo(boxes, { opacity: 0 }, { opacity: 1, stagger: 0.14 })
  .fromTo(line, { strokeDashoffset: 600 }, { strokeDashoffset: 0 });`}</Code>
      <ProsCons tool={{ strong: ['сложные сцены', 'SVG', 'контроль времени'], weak: ['лицензия плагинов', 'императивность'] }} />
      <Verdict>Брать для одной сложной сцены или SVG-объяснения. Не тащить в каждый компонент.</Verdict>
    </div>
  );
}

function LottiePage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Lottie', tag: 'After Effects → JSON', summary: 'Готовая анимация из JSON: циклы, иконки, загрузка, декор.', strong: ['декор', 'иконки', 'кроссплатформенность'], weak: ['не для схем', 'нужен дизайнер'] }} group={{ title: 'Анимации' }} />
      <Section title="Два JSON-файла" lead="Lottie не рисует схему: он проигрывает заранее сделанную анимацию. Это может быть индикатор, иконка или короткий цикл.">
        <DemoGrid>
          <Demo title="Bar-анимация" caption="JSON собран под данные benchmark.">
            <LottiePlayer animationData={lottieBars} loop autoplay style={{ height: 260 }} />
          </Demo>
          <Demo title="Пульс" caption="Маленький цикл для состояния загрузки.">
            <LottiePlayer animationData={lottiePulse} loop autoplay style={{ height: 260 }} />
          </Demo>
        </DemoGrid>
      </Section>
      <Note>Lottie-файл нельзя «поменять данные» без редактора After Effects. Для графиков и схем это плохой выбор, для иконок и декора — хороший.</Note>
      <ProsCons tool={{ strong: ['декор', 'иконки', 'кроссплатформенность'], weak: ['не для схем', 'нужен дизайнер'] }} />
      <Verdict>Брать для иконок, загрузки и декоративных акцентов. Не для объяснения связи между типами.</Verdict>
    </div>
  );
}

function RivePage() {
  const { rive, RiveComponent } = useRive({
    src: 'https://cdn.rive.app/animations/vehicles.riv',
    autoplay: true,
  });
  return (
    <div className="tool-page">
      <ToolHeader tool={{ name: 'Rive', tag: 'интерактивная анимация', summary: 'Состояния и ввод: один файл для web и mobile, реакция на действия.', strong: ['интерактив', 'state machine', 'мобильные'], weak: ['нужен Rive-редактор', 'свой .riv'] }} group={{ title: 'Анимации' }} />
      <Section title="Живой state machine" lead="Rive — не видео: анимация реагирует на состояние и ввод. Пример ниже — публичный демо-файл, не данные курса.">
        <Demo title="Интерактивная сцена" caption="Наведите на сцену; кнопки управляют воспроизведением." tall>
          <div className="rive-wrap">
            <RiveComponent style={{ width: '100%', height: 420 }} />
          </div>
          <div className="button-row">
            <button className="button" onClick={() => rive?.play()}>Play</button>
            <button className="button ghost" onClick={() => rive?.pause()}>Pause</button>
          </div>
        </Demo>
        <Note warn>Для курса нужен свой `.riv`, собранный в Rive-редакторе: данные, подписи, состояния. Без дизайнера это декоративный пример.</Note>
      </Section>
      <Section title="Где Rive сильнее Lottie" lead="Когда важна реакция на действие, а не просто цикл.">
        <ul className="check-list">
          <li>переключатели и состояния интерфейса;</li>
          <li>интерактивные тренажёры;</li>
          <li>мобильное приложение с тем же файлом;</li>
          <li>не подходит для статичных схем и точных графиков.</li>
        </ul>
      </Section>
      <ProsCons tool={{ strong: ['интерактив', 'state machine', 'мобильные'], weak: ['нужен Rive-редактор', 'свой .riv'] }} />
      <Verdict>Брать только если есть Rive-дизайнер и нужен интерактивный тренажёр. Для курса — не первый инструмент.</Verdict>
    </div>
  );
}

export { MotionPage, GsapPage, LottiePage, RivePage };
