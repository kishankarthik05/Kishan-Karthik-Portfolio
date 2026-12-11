import { ArrowDownRight, Cpu, FileText, GitBranch, Globe, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const PILLARS = [
  {
    id: 'web',
    label: 'Web Systems',
    icon: Globe,
    headline: 'Responsive Interfaces & Real-Time Protocols',
    summary:
      'Building clean component-driven web applications with React, Next.js, Tailwind CSS, and real-time WebSockets / HTTP dashboards.',
    specs: [
      { key: 'Stack', val: 'React / Next.js · Tailwind CSS · JavaScript' },
      { key: 'Transport', val: 'WebSockets / HTTP Real-Time Telemetry' },
      { key: 'Applied In', val: 'AquaPulse Live Monitoring Dashboard' },
    ],
  },
  {
    id: 'iot',
    label: 'IoT & Embedded',
    icon: Cpu,
    headline: 'Hardware-to-Cloud Microcontroller Integration',
    summary:
      'Interfacing ESP32 microcontrollers and environmental sensors (pH, TDS, turbidity, temperature) with automated actuation workflows.',
    specs: [
      { key: 'Hardware', val: 'ESP32 · Multi-Sensor Array · Feed Actuator' },
      { key: 'Firmware', val: 'C++ · Embedded C · Arduino IDE' },
      { key: 'Applied In', val: 'AquaPulse Smart Aquarium System' },
    ],
  },
  {
    id: 'ml',
    label: 'ML & DSA',
    icon: GitBranch,
    headline: 'Algorithmic Foundations & Classification Logic',
    summary:
      'Designing custom hierarchical data structures in Python and applying machine learning workflows backed by structured training.',
    specs: [
      { key: 'Core', val: 'Python · Custom Trees · OOP · MySQL' },
      { key: 'Training', val: 'Internshala ML · ICT Academy DSA · NPTEL DBMS' },
      { key: 'Applied In', val: 'FloraNet Hierarchical Classification' },
    ],
  },
] as const;

/**
 * Split-column Hero section with oversized balanced typography on the left,
 * an interactive Engineering Pillars showcase on the right, and a full-width
 * academic/leadership metric strip below.
 */
export function Hero({ theme, onToggleTheme }: HeroProps) {
  const [activePillarId, setActivePillarId] = useState<'web' | 'iot' | 'ml'>('web');
  const activePillar = PILLARS.find((p) => p.id === activePillarId) ?? PILLARS[0];

  return (
    <section
      id="top"
      className="relative z-10 border-b border-zinc-200/80 dark:border-zinc-800/80 pt-10 pb-16 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Subtle top utility bar inside Hero: Role metadata + Theme Switch */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <span>{PROFILE.headlineRole}</span>
            <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
              ·
            </span>
            <span>Adi Shankara Institute of Engineering and Technology</span>
          </p>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-[#101217]/90 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:focus-visible:outline-[#F2B705]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#F2B705]" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#B45309]" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Primary Focal Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1
                className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-6xl leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE.name}
              </h1>

              <p
                className="mt-5 max-w-2xl font-display text-xl font-medium text-zinc-800 dark:text-zinc-200 sm:text-2xl leading-snug"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE.tagline}
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {PROFILE.oneLiner}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111318] px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-[#F2B705] dark:text-[#08090C] dark:hover:bg-[#F5C533] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:focus-visible:outline-[#F2B705]"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-[#101217]/80 px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:focus-visible:outline-[#F2B705]"
              >
                Contact Me
              </a>

              <a
                href={PROFILE.resumePdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium text-zinc-700 hover:text-[#B45309] dark:text-zinc-300 dark:hover:text-[#F2B705] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] dark:focus-visible:outline-[#F2B705]"
              >
                <FileText className="h-4 w-4" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Pillars Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#101217]/95 p-6 shadow-xs">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                  <span className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Focus Areas
                  </span>
                  <div className="flex items-center gap-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 p-1">
                    {PILLARS.map((pillar) => {
                      const isActive = pillar.id === activePillarId;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => setActivePillarId(pillar.id)}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            isActive
                              ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                          }`}
                        >
                          {pillar.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center gap-2.5 text-[#B45309] dark:text-[#F2B705]">
                    <activePillar.icon className="h-4 w-4 shrink-0" />
                    <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                      {activePillar.headline}
                    </h2>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {activePillar.summary}
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-3 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                {activePillar.specs.map((spec) => (
                  <div key={spec.key} className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                      {spec.key}
                    </dt>
                    <dd className="text-xs font-medium text-zinc-800 dark:text-zinc-200 sm:text-right">
                      {spec.val}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Academic & Leadership Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-8 sm:grid-cols-4">
          {PROFILE.highlights.map((item) => (
            <div key={item.label}>
              <dt className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50 tabular-nums sm:text-2xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
