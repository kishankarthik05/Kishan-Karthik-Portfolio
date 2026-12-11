import { PROFILE, SOFT_SKILLS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * First-person About Me section derived directly from Kishan Karthik's
 * resume profile, academic standing, and campus involvement.
 */
export function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      className="relative z-10 border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Section Heading */}
          <div className="lg:col-span-4">
            <span className="font-mono text-xs font-medium text-[#B45309] dark:text-[#F2B705]">
              01. Profile
            </span>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              About Me
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Engineering practical software and connected hardware with a focus on clarity, collaboration, and execution.
            </p>
          </div>

          {/* Right Column: First-person narrative + Soft skills index */}
          <div className="lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-6">
              <h3 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Core Soft Skills
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                {SOFT_SKILLS.map((skill, idx) => (
                  <span key={skill}>
                    <span>{skill}</span>
                    {idx < SOFT_SKILLS.length - 1 && (
                      <span aria-hidden="true" className="mx-2.5 text-zinc-400 dark:text-zinc-600">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
