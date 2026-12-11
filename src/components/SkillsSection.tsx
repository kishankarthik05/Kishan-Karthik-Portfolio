import { useState } from 'react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

type FilterId = 'all' | SkillCategory['id'];

/**
 * Interactive Skills Matrix grouped by category with filter tabs,
 * compositor-animated proficiency bars (scaleX), and hover/focus context reveal.
 */
export function SkillsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [selectedCategory, setSelectedCategory] = useState<FilterId>('all');
  const [activeSkillName, setActiveSkillName] = useState<string | null>(null);

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative z-10 border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs font-medium text-[#B45309] dark:text-[#F2B705]">
              02. Capabilities
            </span>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Technical Skills
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
              Hover or select any skill to inspect how it has been applied across projects and coursework.
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#101217] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              All Areas
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === category.id
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Category Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#101217]/95 p-6"
            >
              <div className="border-b border-zinc-200 dark:border-zinc-800 pb-3.5">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  {category.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {category.summary}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {category.items.map((skill) => {
                  const isFocused = activeSkillName === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => setActiveSkillName(skill.name)}
                      onMouseLeave={() => setActiveSkillName(null)}
                      onFocus={() => setActiveSkillName(skill.name)}
                      onBlur={() => setActiveSkillName(null)}
                      onClick={() =>
                        setActiveSkillName((prev) => (prev === skill.name ? null : skill.name))
                      }
                      className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B45309] dark:focus-visible:outline-[#F2B705]"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-[#B45309] dark:group-hover:text-[#F2B705] transition-colors">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Compositor-only scaleX animated track */}
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800/90">
                        <div
                          className="h-full w-full origin-left rounded-full bg-[#111318] dark:bg-[#F2B705] transition-transform duration-700 ease-out"
                          style={{
                            transform: isVisible ? `scaleX(${skill.level / 100})` : 'scaleX(0)',
                          }}
                        />
                      </div>

                      {/* Hover / tap contextual detail */}
                      <p
                        className={`mt-1.5 text-xs transition-opacity duration-150 ${
                          isFocused
                            ? 'text-zinc-700 dark:text-zinc-300 opacity-100'
                            : 'text-zinc-500 dark:text-zinc-500 opacity-85'
                        }`}
                      >
                        {skill.context}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
