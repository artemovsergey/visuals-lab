---
theme: default
title: "Пять типов — одна цена"
info: |
  Тестовая лекция для Visual Lab
class: text-center
highlighter: shiki
drawings:
  persist: false
transition: slide-left
mdc: true
---

# Пять типов — одна цена

## int, long, double, decimal в C#

<div class="pt-12 opacity-70">
МДК 01.04 · тестовая лекция для Visual Lab
</div>

---
layout: default
---

# int и long: диапазон важнее привычки

| Тип | Размер | Диапазон | Цена |
|---|---:|---|---:|
| `byte` | 8 бит | 0 … 255 | — |
| `int` | 32 бита | ±2,1 млрд | 2,27 нс |
| `long` | 64 бита | ±9,2 × 10¹⁸ | 2,16 нс |

<div class="pt-6 text-sm opacity-70">
<code>int.MaxValue + 1</code> — это <code>int.MinValue</code>. Для проверки нужен <code>checked</code>.
</div>

---
layout: default
---

# double и decimal

```csharp
double  a = 0.1 + 0.2;   // 0.30000000000000004
decimal b = 0.1m + 0.2m; // 0.3
```

<div class="pt-6 space-y-4 text-lg">

**double** — IEEE 754, двоичная дробь, приближение.

**decimal** — десятичная арифметика, точность для денег.

</div>

---
layout: default
---

# Бенчмарк: 20 млн операций

<div class="grid grid-cols-4 gap-4 pt-8">

<div class="p-4 rounded bg-teal-50 border border-teal-200">
<div class="text-sm opacity-60">long</div>
<div class="text-3xl font-bold">2,16</div>
<div class="text-xs">нс</div>
</div>

<div class="p-4 rounded bg-teal-50 border border-teal-200">
<div class="text-sm opacity-60">int</div>
<div class="text-3xl font-bold">2,27</div>
<div class="text-xs">нс</div>
</div>

<div class="p-4 rounded bg-amber-50 border border-amber-200">
<div class="text-sm opacity-60">double</div>
<div class="text-3xl font-bold">2,81</div>
<div class="text-xs">нс</div>
</div>

<div class="p-4 rounded bg-red-50 border border-red-200">
<div class="text-sm opacity-60">decimal</div>
<div class="text-3xl font-bold">13,38</div>
<div class="text-xs">нс</div>
</div>

</div>

<div class="pt-10 text-lg">
int и long почти неразличимы; decimal платит за точность.
</div>

---
layout: default
---

# Правило выбора

<div class="pt-6 space-y-4 text-lg">

1. Целые и счётчики — `int`.
2. Большие идентификаторы и миллиарды — `long`.
3. Деньги и налоги — `decimal`.
4. Научные расчёты и графики — `double`.
5. Сомневаетесь — `decimal` для денег, `int` для остального.

</div>

---
layout: center
class: text-center
---

# Практика: четыре решения

<div class="pt-8 text-left inline-block space-y-3">

1. Цена товара `199.99` и налог `0.20` — какой тип?
2. Количество студентов в группе — какой тип?
3. Номер банковской транзакции — какой тип?
4. Почему `0.1 + 0.2 == 0.3` даёт `false` для `double`?

</div>

<div class="pt-8 text-sm opacity-60">
Сдайте: тип + одно предложение «почему».
</div>
