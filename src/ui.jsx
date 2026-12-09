import React from 'react';

export function ToolHeader({ tool, group }) {
  return (
    <header className="tool-header">
      <a className="back" href="#/">← Все инструменты</a>
      <div className="tool-kicker">{group?.title ?? 'Visual Lab'}</div>
      <h1>{tool.name}</h1>
      <p className="tool-summary">{tool.summary}</p>
      <div className="tool-meta">
        <span className="tag">{tool.tag}</span>
        <span className="demo-count">{tool.strong.length} сильных стороны</span>
      </div>
    </header>
  );
}

export function Section({ title, lead, children, id }) {
  return (
    <section className="section" id={id}>
      {title && <h2>{title}</h2>}
      {lead && <p className="section-lead">{lead}</p>}
      {children}
    </section>
  );
}

export function Demo({ title, caption, children, tall, className = '' }) {
  return (
    <article className={`demo-card${tall ? ' tall' : ''} ${className}`.trim()}>
      <div className="demo-head">
        <h3>{title}</h3>
        {caption && <p>{caption}</p>}
      </div>
      <div className="demo-body">{children}</div>
    </article>
  );
}

export function DemoGrid({ children, wide }) {
  return <div className={`demo-grid${wide ? ' wide' : ''}`}>{children}</div>;
}

export function Code({ children, label }) {
  return (
    <div className="code-block">
      {label && <div className="code-label">{label}</div>}
      <pre><code>{children}</code></pre>
    </div>
  );
}

export function ProsCons({ tool }) {
  return (
    <div className="pros-cons">
      <div className="pros">
        <h3>Сильно</h3>
        <ul>{tool.strong.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="cons">
        <h3>Ограничения</h3>
        <ul>{tool.weak.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  );
}

export function Verdict({ children }) {
  return <div className="verdict"><b>Вывод для курса</b><span>{children}</span></div>;
}

export function Note({ children, warn }) {
  return <p className={`inline-note${warn ? ' warn' : ''}`}>{children}</p>;
}

export function DataBadge({ children = 'демо-данные' }) {
  return <span className="data-badge">{children}</span>;
}

export function PresentationLink({ href, children }) {
  return <a className="button-link" href={href} target="_blank" rel="noreferrer">{children}</a>;
}
