import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

/**
 * Quiet minimal Footer with copyright, navigation links, and theme switch.
 */
export function Footer({ theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-zinc-200/80 dark:border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-500 dark:text-zinc-400">
          <a href="#top" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Top
          </a>
          <a href="#projects" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Projects
          </a>
          <a
            href={PROFILE.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Resume PDF
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#F2B705]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#B45309]" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
