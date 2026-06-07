import { motion } from 'framer-motion';
import { Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';

const Navbar = ({ sections, activeSection, themeIcon, toggleTheme, mobileOpen, onMenuClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-slate-950/80 border-b border-white/10 shadow-soft">
      <div className="mx-auto flex max-w-full items-center justify-between px-4 py-4 sm:px-6 lg:px-8 xl:max-w-[1400px]">
        <a className="text-sm font-semibold tracking-[0.18em] text-slate-100 truncate sm:text-base md:text-lg" href="#home">
          AJAY RATHORE
        </a>

        <nav className="hidden items-center gap-4 md:gap-8 md:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`text-xs sm:text-sm transition-all duration-200 hover:text-primary whitespace-nowrap ${
                activeSection === section.id ? 'text-primary font-semibold' : 'text-slate-400'
              }`}
            >
              {section.label}
            </a>
          ))}

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/70 text-slate-200 transition hover:border-primary hover:text-primary flex-shrink-0"
            aria-label="Toggle theme"
          >
            {themeIcon}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/70 text-slate-200 transition hover:border-primary hover:text-primary flex-shrink-0"
            aria-label="Toggle theme"
          >
            {themeIcon}
          </button>
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/70 text-slate-200 transition hover:border-primary hover:text-primary flex-shrink-0"
            aria-label="Open menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-slate-950/95 md:hidden"
        >
          <div className="space-y-3 px-4 py-4 sm:px-6">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`block rounded-3xl px-4 py-3 text-sm transition hover:bg-slate-900/80 ${
                  activeSection === section.id ? 'text-primary font-semibold' : 'text-slate-300'
                }`}
                onClick={onMenuClick}
              >
                {section.label}
              </a>
            ))}
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://linkedin.com/in/ajay-rathore-b14143170"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/70 text-slate-200 transition hover:border-primary hover:text-primary"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/70 text-slate-200 transition hover:border-primary hover:text-primary"
                aria-label="Contact"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
