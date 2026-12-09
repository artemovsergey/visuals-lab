#set page(paper: "a4", margin: (x: 2.1cm, y: 1.9cm))
#set text(font: "DejaVu Sans", size: 10pt, fill: rgb("#0f2740"))
#set par(justify: false, leading: 0.65em)
#set heading(numbering: "1.")
#show heading.where(level: 1): it => block(above: 1.4em, below: 0.7em)[
  #text(size: 19pt, weight: "bold", fill: rgb("#0f2740"))[#it.body]
]
#show heading.where(level: 2): it => block(above: 1em, below: 0.4em)[
  #text(size: 12pt, weight: "bold", fill: rgb("#0f766e"))[#it.body]
]
#show link: set text(fill: rgb("#0f766e"))

#grid(columns: (1fr, auto), align: (left, right))[
  #text(size: 9pt, fill: rgb("#64748b"))[Visual Lab · тестовая лекция]
][
  #text(size: 9pt, fill: rgb("#64748b"))[МДК 01.04 · ИБ-243]
]

#v(0.3em)
#text(size: 24pt, weight: "bold", fill: rgb("#0f2740"))[
  Пять типов — одна цена: int, long, double, decimal в C\#
]
#v(0.3em)
#text(size: 11pt, fill: rgb("#475569"))[
  Конспект к занятию: как выбор типа данных влияет на диапазон, точность и скорость.
]

#v(0.6em)
#rect(width: 100%, height: 3pt, fill: rgb("#14b8a6"))

= Что хранит переменная?

Тип данных — это не подпись, а контракт: сколько бит занимает значение, какие операции
разрешены и что произойдёт при переполнении. В C\# тип фиксируется при объявлении;
`var` только выводит его из правой части.

#table(
  columns: (1.3fr, 1fr, 2.2fr, 1fr),
  inset: 7pt,
  stroke: 0.4pt + rgb("#cbd5e1"),
  fill: (x, y) => if y == 0 { rgb("#0f2740") } else if calc.even(y) { rgb("#f8fafc") } else { white },
  table.header(
    text(fill: white, weight: "bold")[Тип],
    text(fill: white, weight: "bold")[Размер],
    text(fill: white, weight: "bold")[Диапазон],
    text(fill: white, weight: "bold")[Время],
  ),
  [int], [32 бита], [−2 147 483 648 … 2 147 483 647], [2,27 нс],
  [long], [64 бита], [≈ ±9,22 × 10¹⁸], [2,16 нс],
  [double], [64 бита], [IEEE 754, приближение], [2,81 нс],
  [decimal], [128 бит], [десятичная арифметика], [13,38 нс],
)

#v(0.5em)
#block(fill: rgb("#f0fdfa"), inset: 12pt, radius: 6pt)[
  *Правило.* Целые счётчики — `int`, большие идентификаторы — `long`,
  деньги и налоги — `decimal`, физика и графики — `double`.
]

= Переполнение и точность

#grid(columns: (1fr, 1fr), gutter: 14pt)[
  #block(fill: rgb("#fff7ed"), inset: 12pt, radius: 6pt)[
    *int.MaxValue + 1* заворачивается в −2 147 483 648.
    `checked` превращает это в `OverflowException`.
  ]
  #block(fill: rgb("#eff6ff"), inset: 12pt, radius: 6pt)[
    *0.1 + 0.2* в `double` даёт `0.30000000000000004`.
    В `decimal` — ровно `0.3`.
  ]
]

#pagebreak()

= Цена точности

Реальный benchmark .NET 10 Release, 20 млн операций. Меньше — лучше.

#v(0.4em)
#table(
  columns: (2cm, 1fr, 2.2cm),
  inset: (x: 4pt, y: 6pt),
  stroke: none,
  align: (left, left, right),
  [*int*], [#rect(width: 2.27 / 13.38 * 10cm, height: 9pt, fill: rgb("#14b8a6"), radius: 2pt)], [2,27 нс],
  [*long*], [#rect(width: 2.16 / 13.38 * 10cm, height: 9pt, fill: rgb("#0ea5e9"), radius: 2pt)], [2,16 нс],
  [*double*], [#rect(width: 2.81 / 13.38 * 10cm, height: 9pt, fill: rgb("#f59e0b"), radius: 2pt)], [2,81 нс],
  [*decimal*], [#rect(width: 13.38 / 13.38 * 10cm, height: 9pt, fill: rgb("#ef4444"), radius: 2pt)], [13,38 нс],
)

#v(0.4em)
#text(size: 9pt, fill: rgb("#64748b"))[
  Источник: Visual Lab, benchmark `int/long/double/decimal`, .NET 10 Release, 20 млн операций.
]

= Практика

#enum(
  [Налог на товар за 1 999,99 ₽: какой тип выбрать и почему?],
  [Количество студентов в группе: `int` или `long`?],
  [Номер банковской транзакции: `int`, `long` или `string`?],
  [Почему `0.1 + 0.2 != 0.3` в `double` и что выбрать для денег?],
)

#v(0.3em)
#block(fill: rgb("#f8fafc"), inset: 10pt, radius: 6pt)[
  *Ответы.* `decimal`; `int` (диапазона хватает); `long` или `string` (идентификатор
  может быть длинным); `double` хранит двоичное приближение, для денег — `decimal`.
]
