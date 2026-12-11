import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Clean, minimal list format for Educational Background and Certifications / Training.
 * Uses hairline dividers and tabular numerals for durations and CGPA.
 */
export function EducationSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="education"
      className="relative z-10 border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Academic Degree */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-medium text-[#B45309] dark:text-[#F2B705]">
              05. Academic Foundation
            </span>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Education &amp; Certifications
            </h2>

            <div className="mt-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#101217]/95 p-6">
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {EDUCATION.status}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                {EDUCATION.institution}
              </p>
              <div className="mt-5 flex items-baseline justify-between border-t border-zinc-200 dark:border-zinc-800 pt-4">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Cumulative GPA
                </span>
                <span className="font-mono text-lg font-semibold text-[#B45309] dark:text-[#F2B705] tabular-nums">
                  {EDUCATION.cgpa} / 10
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Certifications & Training List */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Certifications &amp; Technical Training
            </h3>

            <ul className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div>
                    <p className="text-base font-medium text-zinc-950 dark:text-zinc-100">
                      {cert.title}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400 tabular-nums shrink-0">
                    {cert.duration}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
