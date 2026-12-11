import { ArrowUpRight, Cpu, Github, GitMerge, Play, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Projects Showcase featuring Kishan's two flagship projects (AquaPulse & FloraNet)
 * with architectural cards, clean unboxed tech metadata, GitHub/Demo actions,
 * and an interactive technical explorer modal for both systems.
 */
export function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative z-10 border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-medium text-[#B45309] dark:text-[#F2B705]">
              04. Selected Builds
            </span>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            End-to-end builds spanning embedded IoT sensor hardware, WebSockets interfaces, and custom Python data structures.
          </p>
        </div>

        {/* 2-Column Project Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="project-card flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#101217]/95 p-6 sm:p-7 hover:border-zinc-300 dark:hover:border-zinc-700 hover:shadow-lg dark:hover:shadow-black/40"
            >
              <div>
                {/* Custom Inline Architectural Schematic Banner */}
                <div className="mb-6 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0D12]">
                  {project.id === 'aquapulse' ? <AquaPulseDiagram /> : <FloraNetDiagram />}
                </div>

                {/* Unboxed metadata line */}
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {project.category}
                </p>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#B45309] dark:text-[#F2B705]">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.description}
                </p>

                {/* Architectural Framing Highlights */}
                <ul className="mt-5 space-y-2 border-t border-zinc-200 dark:border-zinc-800 pt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.architectureHighlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B45309] dark:bg-[#F2B705]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack (Unboxed) + Action Links */}
              <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-5">
                <p className="font-mono text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <span className="font-medium text-zinc-900 dark:text-zinc-200">Stack: </span>
                  {project.techStack.join(' · ')}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-500">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">Tools: </span>
                  {project.tools.join(' · ')}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#111318] px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-[#F2B705] dark:text-[#08090C] dark:hover:bg-[#F5C533] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>{project.demoLabel}</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Technical Preview Modal */}
      {activeModalProject && (
        <ProjectExplorerModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}

/**
 * Clean custom SVG architectural schematic for AquaPulse IoT system
 */
function AquaPulseDiagram() {
  return (
    <div className="p-4 sm:p-5">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-3">
        <span>System Architecture</span>
        <span>ESP32 · WebSockets / HTTP</span>
      </div>
      <svg
        viewBox="0 0 460 120"
        className="w-full h-auto"
        role="img"
        aria-label="AquaPulse hardware to dashboard architecture schematic"
      >
        {/* Sensors Block */}
        <rect
          x="8"
          y="18"
          width="116"
          height="84"
          rx="8"
          className="fill-white dark:fill-[#13161E] stroke-zinc-300 dark:stroke-zinc-700"
          strokeWidth="1.2"
        />
        <text x="66" y="42" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[11px] font-semibold">
          Sensor Array
        </text>
        <text x="66" y="61" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
          pH · TDS
        </text>
        <text x="66" y="77" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
          Turbidity · Temp
        </text>

        {/* Connector 1 */}
        <line
          x1="124"
          y1="60"
          x2="168"
          y2="60"
          className="stroke-[#B45309] dark:stroke-[#F2B705]"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* ESP32 Core */}
        <rect
          x="168"
          y="18"
          width="124"
          height="84"
          rx="8"
          className="fill-white dark:fill-[#13161E] stroke-[#B45309] dark:stroke-[#F2B705]"
          strokeWidth="1.4"
        />
        <text x="230" y="45" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[11px] font-semibold">
          ESP32 Controller
        </text>
        <text x="230" y="64" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
          C++ / Embedded C
        </text>
        <text x="230" y="80" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
          Auto Feeder Logic
        </text>

        {/* Connector 2 */}
        <line
          x1="292"
          y1="60"
          x2="336"
          y2="60"
          className="stroke-[#B45309] dark:stroke-[#F2B705]"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Web Dashboard */}
        <rect
          x="336"
          y="18"
          width="116"
          height="84"
          rx="8"
          className="fill-white dark:fill-[#13161E] stroke-zinc-300 dark:stroke-zinc-700"
          strokeWidth="1.2"
        />
        <text x="394" y="45" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[11px] font-semibold">
          Web Dashboard
        </text>
        <text x="394" y="64" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
          HTML5 · CSS3 · JS
        </text>
        <text x="394" y="80" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 text-[10px]">
          Live Telemetry
        </text>
      </svg>
    </div>
  );
}

/**
 * Clean custom SVG hierarchical tree schematic for FloraNet DSA framework
 */
function FloraNetDiagram() {
  return (
    <div className="p-4 sm:p-5">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-3">
        <span>Hierarchical Tree Taxonomy</span>
        <span>Python · Custom DSA</span>
      </div>
      <svg
        viewBox="0 0 460 120"
        className="w-full h-auto"
        role="img"
        aria-label="FloraNet custom hierarchical classification tree diagram"
      >
        {/* Edges */}
        <line x1="230" y1="30" x2="120" y2="62" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.4" />
        <line x1="230" y1="30" x2="340" y2="62" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.4" />
        <line x1="120" y1="74" x2="65" y2="100" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.4" />
        <line x1="120" y1="74" x2="175" y2="100" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.4" />
        <line x1="340" y1="74" x2="285" y2="100" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.4" />
        <line x1="340" y1="74" x2="395" y2="100" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.4" />

        {/* Root Node */}
        <rect x="170" y="10" width="120" height="24" rx="6" className="fill-white dark:fill-[#13161E] stroke-[#B45309] dark:stroke-[#F2B705]" strokeWidth="1.4" />
        <text x="230" y="26" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 text-[10px] font-semibold">
          Root: Physical Traits
        </text>

        {/* Level 1 Nodes */}
        <rect x="65" y="54" width="110" height="22" rx="5" className="fill-white dark:fill-[#13161E] stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.2" />
        <text x="120" y="69" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px]">
          Petal Symmetry
        </text>

        <rect x="285" y="54" width="110" height="22" rx="5" className="fill-white dark:fill-[#13161E] stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.2" />
        <text x="340" y="69" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 text-[10px]">
          Leaf &amp; Stem Form
        </text>

        {/* Leaf Nodes */}
        {[
          { x: 25, label: 'Radial' },
          { x: 135, label: 'Bilateral' },
          { x: 245, label: 'Woody' },
          { x: 355, label: 'Herbaceous' },
        ].map((node) => (
          <g key={node.label}>
            <rect
              x={node.x}
              y="92"
              width="80"
              height="20"
              rx="4"
              className="fill-white dark:fill-[#13161E] stroke-zinc-300 dark:stroke-zinc-700"
              strokeWidth="1"
            />
            <text
              x={node.x + 40}
              y="105"
              textAnchor="middle"
              className="fill-zinc-600 dark:fill-zinc-400 text-[9px]"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Interactive Preview Modal allowing visitors to test the functional logic
 * described in Kishan's resume for AquaPulse and FloraNet.
 */
function ProjectExplorerModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // AquaPulse Interactive Telemetry Simulator State
  const [ph, setPh] = useState(7.1);
  const [tds, setTds] = useState(245);
  const [turbidity, setTurbidity] = useState(1.8);
  const [temp, setTemp] = useState(25.4);
  const [feedCount, setFeedCount] = useState(0);

  // FloraNet Interactive Tree Filter State
  const [symmetry, setSymmetry] = useState<'all' | 'Radial' | 'Bilateral'>('all');
  const [petalCount, setPetalCount] = useState<'all' | '5 Petals' | 'Multiple'>('all');

  const sampleSpecies = [
    { name: 'Hibiscus rosa-sinensis', symmetry: 'Radial', petals: '5 Petals', stem: 'Woody' },
    { name: 'Rosa indica', symmetry: 'Radial', petals: 'Multiple', stem: 'Woody' },
    { name: 'Catharanthus roseus', symmetry: 'Radial', petals: '5 Petals', stem: 'Herbaceous' },
    { name: 'Orchidaceae (Phalaenopsis)', symmetry: 'Bilateral', petals: '5 Petals', stem: 'Herbaceous' },
  ];

  const filteredSpecies = sampleSpecies.filter(
    (sp) =>
      (symmetry === 'all' || sp.symmetry === symmetry) &&
      (petalCount === 'all' || sp.petals === petalCount)
  );

  const sampleNewReadings = () => {
    setPh(Number((6.8 + Math.random() * 0.7).toFixed(2)));
    setTds(Math.round(215 + Math.random() * 65));
    setTurbidity(Number((1.1 + Math.random() * 1.4).toFixed(2)));
    setTemp(Number((24.6 + Math.random() * 1.8).toFixed(1)));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#101217] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div>
            <p className="font-mono text-xs text-[#B45309] dark:text-[#F2B705]">
              {project.demoLabel}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50"
            >
              {project.title} — {project.subtitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close interactive preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {project.id === 'aquapulse' ? (
          <div className="mt-5 space-y-5">
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Interactive simulation of the AquaPulse ESP32 WebSockets monitoring dashboard described in the resume. Sample sensor readings or trigger the automated feeder action below.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'pH Level', val: `${ph}`, unit: 'pH' },
                { label: 'TDS', val: `${tds}`, unit: 'ppm' },
                { label: 'Turbidity', val: `${turbidity}`, unit: 'NTU' },
                { label: 'Temperature', val: `${temp}`, unit: '°C' },
              ].map((sensor) => (
                <div
                  key={sensor.label}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#08090C] p-3.5"
                >
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{sensor.label}</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-zinc-950 dark:text-zinc-50 tabular-nums">
                    {sensor.val}{' '}
                    <span className="text-xs font-normal text-zinc-500">{sensor.unit}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#08090C] p-4">
              <div className="flex items-center gap-2.5 text-sm text-zinc-800 dark:text-zinc-200">
                <Cpu className="h-4 w-4 text-[#B45309] dark:text-[#F2B705]" />
                <span>
                  Automated Fish Feeder Cycles:{' '}
                  <strong className="font-mono tabular-nums">{feedCount}</strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={sampleNewReadings}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Poll Sensors</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFeedCount((c) => c + 1)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#111318] px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-[#F2B705] dark:text-[#08090C]"
                >
                  <span>Trigger Feed Cycle</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              Interactive walkthrough of FloraNet&apos;s attribute-based hierarchical tree filtering concept implemented with Python OOP and custom data structures.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Filter Node 1: Symmetry
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'Radial', 'Bilateral'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSymmetry(opt)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        symmetry === opt
                          ? 'bg-[#111318] text-white dark:bg-[#F2B705] dark:text-[#08090C]'
                          : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {opt === 'all' ? 'All' : opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Filter Node 2: Petal Structure
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(['all', '5 Petals', 'Multiple'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPetalCount(opt)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        petalCount === opt
                          ? 'bg-[#111318] text-white dark:bg-[#F2B705] dark:text-[#08090C]'
                          : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {opt === 'all' ? 'All' : opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#08090C] p-4">
              <div className="mb-3 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <GitMerge className="h-3.5 w-3.5 text-[#B45309] dark:text-[#F2B705]" />
                  Matched Tree Leaves
                </span>
                <span className="font-mono tabular-nums">{filteredSpecies.length} matches</span>
              </div>

              {filteredSpecies.length === 0 ? (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  No matching species in this branch combination. Reset a filter node above.
                </p>
              ) : (
                <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {filteredSpecies.map((sp) => (
                    <li
                      key={sp.name}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
                    >
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">
                        {sp.name}
                      </span>
                      <span className="font-mono text-zinc-500 dark:text-zinc-400">
                        {sp.symmetry} · {sp.petals} · {sp.stem}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
