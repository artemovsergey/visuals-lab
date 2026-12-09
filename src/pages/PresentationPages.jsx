import React, { useState } from 'react';
import {
  Deck, Slide, Heading, Text, Box, FlexBox, Progress, SlideLayout, UnorderedList, ListItem,
} from 'spectacle';
import {
  Code, Demo, DemoGrid, Note, PresentationLink, ProsCons, Section, ToolHeader, Verdict,
} from '../ui';

const presentationTool = (name, tag, summary, strong, weak) => ({ name, tag, summary, strong, weak });
const presentationGroup = { title: 'Презентации' };

const spectacleTheme = {
  fonts: { header: 'Inter, system-ui, sans-serif', text: 'Inter, system-ui, sans-serif' },
  colors: { primary: '#0f2740', secondary: '#14b8a6', tertiary: '#f8fafc', quaternary: '#64748b' },
};

function SpectacleDeck({ onExit }) {
  return (
    <div className="spectacle-page">
      <Deck theme={spectacleTheme} transition={{ type: 'fade' }}>
        <Slide>
          <FlexBox height="100%" flexDirection="column" justifyContent="center" alignItems="flex-start">
            <Text fontSize="18px" color="#64748b" textTransform="uppercase" letterSpacing="2px">Visual Lab · Presentations</Text>
            <Heading fontSize="72px" margin="0 0 18px">Spectacle</Heading>
            <Text fontSize="30px" color="#475569" maxWidth="800px">Слайды — это React-компоненты. Можно вставить живой график, canvas или видео.</Text>
          </FlexBox>
        </Slide>
        <Slide>
          <Heading fontSize="52px">Почему React-слайды</Heading>
          <FlexBox marginTop="30px" gap="24px">
            {[
              ['Компоненты', 'график и анимация — прямо на слайде'],
              ['Состояние', 'переключатели и интерактив без iframe'],
              ['Тема', 'один дизайн-токен на всю колоду'],
            ].map(([title, text]) => (
              <Box key={title} padding="26px" background="#f8fafc" border="1px solid #cbd5e1" borderRadius="14px" width="30%">
                <Heading fontSize="26px" margin="0 0 8px">{title}</Heading>
                <Text fontSize="19px" color="#475569" margin="0">{text}</Text>
              </Box>
            ))}
          </FlexBox>
          <Text fontSize="18px" color="#64748b" marginTop="28px">← → листать; внизу прогресс.</Text>
        </Slide>
        <Slide>
          <Heading fontSize="52px">Живой график на слайде</Heading>
          <Text fontSize="22px" color="#475569" marginTop="12px">Это не картинка: компонент можно обновить вместе с данными.</Text>
          <Box marginTop="26px" padding="20px" background="#fff" border="1px solid #cbd5e1" borderRadius="12px">
            <FlexBox gap="18px" alignItems="flex-end" height="220px">
              {[['int', 2.27, '#14b8a6'], ['long', 2.16, '#0ea5e9'], ['double', 2.81, '#f59e0b'], ['decimal', 13.38, '#ef4444']].map(([label, value, color]) => (
                <FlexBox key={label} flexDirection="column" alignItems="center" gap="8px" flex="1">
                  <Box style={{ height: `${(value / 13.38) * 180}px`, width: '100%', background: color, borderRadius: '8px 8px 0 0' }} />
                  <Text fontSize="18px" margin="0">{label}</Text>
                  <Text fontSize="16px" color="#64748b" margin="0">{value} нс</Text>
                </FlexBox>
              ))}
            </FlexBox>
          </Box>
        </Slide>
        <Slide>
          <Heading fontSize="52px">Вывод</Heading>
          <UnorderedList fontSize="26px" color="#334155" marginTop="24px">
            <ListItem>Spectacle — если колода уже живёт в React и нужны живые демо.</ListItem>
            <ListItem>Reveal.js React — если нужен PDF и знакомый экосистемный формат.</ListItem>
            <ListItem>Slidev — если авторы пишут Markdown и не хотят React-код.</ListItem>
          </UnorderedList>
          <Box position="absolute" bottom="24px" left="40px">
            <PresentationLink href="#/">← Вернуться в каталог</PresentationLink>
          </Box>
        </Slide>
        <Progress />
      </Deck>
      <button className="spectacle-exit" onClick={onExit}>← Выйти из деки</button>
    </div>
  );
}

function SpectaclePage() {
  const [live, setLive] = useState(false);
  if (live) return <SpectacleDeck onExit={() => setLive(false)} />;
  return (
    <div className="tool-page">
      <ToolHeader tool={presentationTool('Spectacle', 'React-презентация', 'Слайды как React-компоненты: живые графики, canvas, видео и общее состояние.', ['React-компоненты', 'живые данные', 'тема из токенов'], ['fullscreen-рантайм', 'PDF отдельно'])} group={presentationGroup} />
      <Section title="Как выглядит" lead="Это настоящие слайды Spectacle, снятые из работающей деки. Нажмите кнопку ниже, чтобы открыть живую колоду на весь экран.">
        <DemoGrid>
          <Demo title="Титул" caption="Тема и типографика задаются объектом theme.">
            <img className="static-img" src="./static/spectacle-1.png" alt="Титульный слайд Spectacle" />
          </Demo>
          <Demo title="Три тезиса" caption="Слайд — FlexBox с карточками, а не картинка.">
            <img className="static-img" src="./static/spectacle-2.png" alt="Слайд Spectacle с тремя карточками" />
          </Demo>
        </DemoGrid>
        <div className="button-row">
          <button className="button" onClick={() => setLive(true)}>Запустить живую деку →</button>
        </div>
        <Note>Живая дека открывается на весь экран: листайте стрелками ← →. На телефоне лучше повернуть экран горизонтально; выйти можно кнопкой в правом верхнем углу.</Note>
      </Section>
      <Section title="Что умеет" lead="Spectacle оправдан, когда слайд должен быть компонентом, а не статичной картинкой.">
        <ul className="check-list">
          <li>React-график, canvas или видео прямо на слайде;</li>
          <li>состояние и интерактив без iframe;</li>
          <li>тема из дизайн-токенов и переходы;</li>
          <li>прогресс и навигация из коробки;</li>
          <li>PDF и раздатки — отдельным инструментом, не сильная сторона.</li>
        </ul>
      </Section>
      <Code label="Слайд">{`<Deck theme={theme}>
  <Slide>
    <Heading>Типы данных</Heading>
    <BarChart data={benchmark} />
  </Slide>
  <Progress />
</Deck>`}</Code>
      <ProsCons tool={presentationTool('Spectacle', 'React-презентация', '', ['React-компоненты', 'живые данные', 'тема из токенов'], ['fullscreen-рантайм', 'PDF отдельно'])} />
      <Verdict>Брать для внутренних живых демо и защиты проекта. Для студенческой раздатки оставить Reveal + PDF.</Verdict>
    </div>
  );
}

function RevealPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={presentationTool('Reveal.js React', 'React-презентация', 'Проверенный Reveal.js с React-обёрткой: PDF, заметки, плагины.', ['PDF и заметки', 'экосистема', 'уже используется в курсе'], ['React-обёртка тоньше', 'стили вручную'])} group={presentationGroup} />
      <Section title="Живая колода из курса" lead="Ниже — не скриншот, а опубликованная HTML-презентация курса МДК 01.04. Её можно листать и открыть на телефоне.">
        <Demo title="14 слайдов: типы данных C#" caption="HTML-сборка на GitHub Pages; PDF собирается отдельно." tall>
          <div className="iframe-wrap">
            <iframe title="Reveal.js презентация курса" src="https://artemovsergey.github.io/mdk0104-ib243/presentations/1-l1/" loading="lazy" />
          </div>
        </Demo>
        <Note>PDF и Excalidraw-доска — основные форматы для студента; HTML-колода — для просмотра в браузере и на телефоне.</Note>
      </Section>
      <Section title="Почему Reveal.js" lead="Самый проверенный путь для учебной презентации: листание, заметки докладчика, PDF и плагины.">
        <DemoGrid>
          <Demo title="Плюсы">
            <ul className="check-list">
              <li>печать в PDF из браузера;</li>
              <li>заметки и плагины;</li>
              <li>работает на GitHub Pages;</li>
              <li>уже есть в пайплайне курса.</li>
            </ul>
          </Demo>
          <Demo title="Минусы">
            <ul className="check-list">
              <li>React-обёртка тоньше, чем Spectacle;</li>
              <li>стили и компоненты пишутся вручную;</li>
              <li>PDF нужно проверять на обрезку.</li>
            </ul>
          </Demo>
        </DemoGrid>
      </Section>
      <ProsCons tool={presentationTool('Reveal.js React', 'React-презентация', '', ['PDF и заметки', 'экосистема', 'уже используется в курсе'], ['React-обёртка тоньше', 'стили вручную'])} />
      <Verdict>Оставить основным форматом учебной презентации: PDF + HTML + доска. Spectacle — для внутренних живых демо.</Verdict>
    </div>
  );
}

function SlidevPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={presentationTool('Slidev', 'Markdown-презентация', 'Markdown + Vue: быстрые технические слайды, код и темы.', ['Markdown', 'код и подсветка', 'быстрый старт'], ['Vue, не React', 'свой рантайм'])} group={presentationGroup} />
      <Section title="Подход" lead="Slidev — ближайший конкурент Reveal, но на Vue. Автор пишет Markdown, а не JSX; код и подсветка уже встроены.">
        <DemoGrid>
          <Demo title="Слайд — это Markdown">
            <Code label="slides.md">{`# Типы данных

- int — 32 бита
- decimal — деньги

\`\`\`csharp
decimal total = 42.50m;
\`\`\``}</Code>
          </Demo>
          <Demo title="Когда выбрать">
            <ul className="check-list">
              <li>авторы — преподаватели, а не React-разработчики;</li>
              <li>нужен быстрый технический доклад;</li>
              <li>Vue-экосистема не смущает;</li>
              <li>для курса на React — лишний рантайм.</li>
            </ul>
          </Demo>
        </DemoGrid>
      </Section>
      <Note>Slidev не проверялся в этом стенде: это сравнение форматов, а не живая демонстрация. Официальный сайт — <a href="https://sli.dev" target="_blank" rel="noreferrer">sli.dev</a>.</Note>
      <ProsCons tool={presentationTool('Slidev', 'Markdown-презентация', '', ['Markdown', 'код и подсветка', 'быстрый старт'], ['Vue, не React', 'свой рантайм'])} />
      <Verdict>Брать, если презентации пишут в Markdown и команда не на React. В наш React-пайплайн не встраивать.</Verdict>
    </div>
  );
}

function MdxDeckPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={presentationTool('MDX Deck', 'MDX-презентация', 'MDX-слайды: Markdown и React-компоненты в одном файле.', ['MDX', 'компоненты', 'простота'], ['проект давно не развивается', 'мало готовых тем'])} group={presentationGroup} />
      <Section title="Идея" lead="MDX Deck — самый прямолинейный формат: каждый слайд это MDX, то есть Markdown с React-компонентами.">
        <Code label="deck.mdx">{`# Типы данных

<Chart data={benchmark} />

---

## decimal
Точность важнее скорости.`}</Code>
      </Section>
      <Section title="Почему не выбрали" lead="Для нового курса важна поддерживаемость. MDX Deck давно не развивается так активно, как Reveal и Slidev.">
        <ul className="check-list">
          <li>MDX-синтаксис удобен авторам;</li>
          <li>React-компоненты на слайде;</li>
          <li>мало готовых тем и плагинов;</li>
          <li>PDF и мобильный просмотр — вручную.</li>
        </ul>
      </Section>
      <Note>Это сравнение, не живая колода. Идею MDX можно повторить в Reveal/Spectacle, не добавляя ещё один рантайм.</Note>
      <ProsCons tool={presentationTool('MDX Deck', 'MDX-презентация', '', ['MDX', 'компоненты', 'простота'], ['проект давно не развивается', 'мало готовых тем'])} />
      <Verdict>Не брать как основу: идея хорошая, но поддержка и PDF слабее, чем у Reveal.</Verdict>
    </div>
  );
}

function ReactPdfPage() {
  return (
    <div className="tool-page">
      <ToolHeader tool={presentationTool('React-PDF', 'PDF из React', 'PDF-документы и раздатки из React-компонентов, а не слайды.', ['PDF-раздатки', 'печать', 'автоматизация'], ['не презентация', 'ограниченный CSS'])} group={presentationGroup} />
      <Section title="Не слайды, а раздатка" lead="React-PDF собирает PDF из компонентов. Это удобно для методичек, заданий и печатных раздаток, но не для листания слайдов.">
        <DemoGrid>
          <Demo title="Что получается">
            <ul className="check-list">
              <li>стабильная вёрстка A4;</li>
              <li>колонтитулы и нумерация;</li>
              <li>генерация из данных;</li>
              <li>не интерактивно и не для экрана.</li>
            </ul>
          </Demo>
          <Demo title="Где пригодится">
            <ul className="check-list">
              <li>практика на печать;</li>
              <li>раздатка к лекции;</li>
              <li>сертификаты и ведомости;</li>
              <li>не замена HTML-презентации.</li>
            </ul>
          </Demo>
        </DemoGrid>
        <Demo title="Пример раздатки из курса" caption="PDF, собранный из HTML-колоды; React-PDF дал бы более строгую печатную вёрстку.">
          <PresentationLink href="https://artemovsergey.github.io/mdk0104-ib243/presentations/1-l1/course.pdf">Открыть PDF курса</PresentationLink>
        </Demo>
      </Section>
      <Code label="Document">{`<Document>
  <Page size="A4" style={styles.page}>
    <Text>Практическая работа № 1</Text>
    <View style={styles.block}>...</View>
  </Page>
</Document>`}</Code>
      <ProsCons tool={presentationTool('React-PDF', 'PDF из React', '', ['PDF-раздатки', 'печать', 'автоматизация'], ['не презентация', 'ограниченный CSS'])} />
      <Verdict>Держать в уме для печатных раздаток, но не смешивать с презентацией. Для слайдов — Reveal/Spectacle.</Verdict>
    </div>
  );
}

export { SpectaclePage, RevealPage, SlidevPage, MdxDeckPage, ReactPdfPage };
