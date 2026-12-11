import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Vertical Experience & Campus Leadership Timeline revealed via Intersection Observer.
 * Uses clean hairline markers without decorative pulsing dots or thick left borders.
 */
export function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="experience"
      className="relative z-10 border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky-Feel Heading Column */}
          <div className="lg:col-span-4">
            <span className="font-mono text-xs font-medium text-[#B45309] dark:text-[#F2B705]">
              03. Leadership &amp; Roles
            </span>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Extracurricular technical leadership, campus event operations, and hands-on engineering training at ASIET.
            </p>
          </div>

          {/* Right Vertical Timeline */}
          <div className="lg:col-span-8">
            <ol className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <TimelineItem key={item.id} item={item} index={idx} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  item,
  index,
}: {
  item: (typeof EXPERIENCE_TIMELINE)[number];
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLLIElement>(0.15);

  return (
    <li
      ref={ref}
      className={`relative pl-8 ${isVisible ? 'reveal-visible' : 'reveal-hidden'}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {/* Clean geometric timeline node */}
      <span
        aria-hidden="true"
        className="absolute top-2 left-0 flex h-4 w-4 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-[#FAFAFA] dark:bg-[#08090C]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#B45309] dark:bg-[#F2B705]" />
      </span>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#101217]/95 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <span>{item.category}</span>
          <span className="font-mono tabular-nums">{item.period}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          {item.role}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#B45309] dark:text-[#F2B705]">
          {item.organization}
        </p>

        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {item.highlights.map((bullet, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
