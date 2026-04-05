const stages = [
  {
    name: "Stage 1",
    specs: ["Белая циклорама 7×8 м", "Хромакей 7×8 м"],
    note: "Универсальная площадка под рекламу, интервью и предметку.",
  },
  {
    name: "Stage 2",
    specs: ["Белая циклорама 9×5 м"],
    note: "Вытянутый зал — удобно для постановочных кадров и портрета.",
  },
];

export default function Home() {
  return (
    <div className="grain flex min-h-full flex-col">
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--cyclorama)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a
            href="#hero"
            className="[font-family:var(--font-display)] text-xl font-semibold tracking-[0.12em] sm:text-2xl"
          >
            2MINT
          </a>
          <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
            <a href="#stages" className="transition hover:text-[var(--ink)]">
              Павильоны
            </a>
            <a href="#about" className="transition hover:text-[var(--ink)]">
              О студии
            </a>
            <a href="#contact" className="transition hover:text-[var(--ink)]">
              Контакты
            </a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col">
        {/* Киношная «перфорация» — декоративная полоса */}
        <div
          aria-hidden
          className="flex h-3 w-full gap-px bg-[var(--ink)] px-[10%] opacity-[0.15] [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
        >
          {Array.from({ length: 48 }).map((_, i) => (
            <span key={i} className="h-full flex-1 bg-[var(--cyclorama)]" />
          ))}
        </div>

        <section
          id="hero"
          className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-5 pb-20 pt-14 sm:px-8 sm:pt-20"
        >
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--muted)]">
            Кино · фото · арт в одном пространстве
          </p>
          <div className="space-y-6">
            <h1
              className="[font-family:var(--font-display)] text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-[1.05] tracking-tight text-[var(--ink)]"
            >
              Просторная студия,
              <br />
              где съёмка встречается с искусством
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
              Белые павильоны под задачи киноиндустрии — и одновременно живая
              галерея: мы коллаборируем с художниками и показываем их работы прямо
              в студии. Как свет на циклораме — мягко, чисто, без лишнего шума.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center border border-[var(--ink)] bg-[var(--ink)] px-8 text-sm font-medium tracking-wide text-[var(--cyclorama)] transition hover:bg-transparent hover:text-[var(--ink)]"
            >
              Забронировать павильон
            </a>
            <a
              href="#stages"
              className="inline-flex h-12 items-center justify-center border border-[var(--line)] bg-transparent px-8 text-sm font-medium tracking-wide text-[var(--ink)] transition hover:border-[var(--ink)]"
            >
              Смотреть залы
            </a>
          </div>
        </section>

        <section
          id="stages"
          className="border-t border-[var(--line)] bg-[var(--cyclorama-deep)]/50 py-20"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mb-12 max-w-xl space-y-3">
              <h2 className="[font-family:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                Павильоны
              </h2>
              <p className="text-[var(--muted)]">
                Два независимых зала — под разный масштаб и сценарий. Размеры —
                как на площадке: сразу понятно, «влезет» ли декорация.
              </p>
            </div>
            <ul className="grid gap-6 md:grid-cols-2">
              {stages.map((stage) => (
                <li
                  key={stage.name}
                  className="flex flex-col border border-[var(--line)] bg-[var(--cyclorama)] p-8 shadow-[0_1px_0_rgba(18,18,18,0.06)]"
                >
                  <div className="mb-6 flex items-baseline justify-between gap-4">
                    <h3 className="[font-family:var(--font-display)] text-2xl font-semibold">
                      {stage.name}
                    </h3>
                    <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs uppercase tracking-wider text-[var(--muted)]">
                      павильон
                    </span>
                  </div>
                  <ul className="mb-6 space-y-2 text-sm text-[var(--ink)]">
                    {stage.specs.map((line) => (
                      <li
                        key={line}
                        className="flex gap-2 border-l-2 border-[var(--ink)]/20 pl-3"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto text-sm leading-relaxed text-[var(--muted)]">
                    {stage.note}
                  </p>
                  <a
                    href="#contact"
                    className="mt-8 inline-flex w-fit items-center text-sm font-medium text-[var(--ink)] underline-offset-4 transition hover:underline"
                  >
                    Забронировать {stage.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <h2 className="[font-family:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                О студии
              </h2>
              <div className="space-y-6 text-[var(--muted)] leading-relaxed">
                <p>
                  Мы давно в индустрии и говорим на языке съёмочной группы: свет,
                  сетка, тишина между дублями, дедлайны — всё это привычный
                  рабочий ритм.
                </p>
                <p>
                  Параллельно мы развиваем{" "}
                  <strong className="font-medium text-[var(--ink)]">
                    арт-коллаборации
                  </strong>
                  : приглашаем художников и временно превращаем часть
                  пространства в выставку. Кино и изобразительное искусство здесь
                  не конкурируют — они подсвечивают друг друга, как софиты на
                  сцене.
                </p>
                <p>
                  Если тебе близок такой микс — напиши нам: обсудим формат
                  экспозиции или съёмки.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-[var(--line)] bg-[var(--cyclorama-deep)]/40 py-20"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
            <div className="max-w-lg space-y-4">
              <h2 className="[font-family:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                Забронировать или задать вопрос
              </h2>
              <p className="text-[var(--muted)]">
                Оставь контакт — менеджер свяжется и подберёт слот под твою
                задачу. Для учебного проекта кнопка ведёт на якорь; позже сюда
                можно подключить форму или мессенджер.
              </p>
            </div>
            <div className="flex flex-col gap-4 text-sm sm:text-right">
              <a
                href="tel:+79916474000"
                className="text-lg font-medium text-[var(--ink)] transition hover:opacity-80"
              >
                +7 991 647 40 00
              </a>
              <a
                href="mailto:hello@2mint.ru"
                className="text-[var(--muted)] underline-offset-4 transition hover:text-[var(--ink)] hover:underline"
              >
                hello@2mint.ru
              </a>
              <p className="max-w-xs text-[var(--muted)] sm:ml-auto sm:text-right">
                м. Сокол, Ленинградский проспект 80, корпус 22
              </p>
              <a
                href="#hero"
                className="mt-2 inline-flex h-12 items-center justify-center border border-[var(--ink)] bg-[var(--ink)] px-8 text-sm font-medium text-[var(--cyclorama)] transition hover:bg-transparent hover:text-[var(--ink)] sm:ml-auto sm:w-fit"
              >
                Наверх
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[var(--line)] py-8 text-center text-xs text-[var(--muted)]">
        <p>Учебный лендинг · стилистика «фото-белый» циклорамы</p>
      </footer>
    </div>
  );
}
