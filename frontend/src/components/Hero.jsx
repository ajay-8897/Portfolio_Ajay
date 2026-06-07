import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const technologies = ['Python', 'SQL', 'Machine Learning', 'Power BI', 'Generative AI', 'FastAPI'];

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto flex max-w-full flex-col gap-8 sm:gap-12 lg:flex-row lg:items-center lg:gap-12 xl:max-w-[1400px]">
        <div className="w-full lg:w-6/12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="w-full max-w-xl"
          >
            <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl md:text-6xl" style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)' }}>
              Hello, I&apos;m <span className="text-gradient">Ajay Rathore</span>
            </h1>
            <p className="mt-4 text-lg font-medium text-slate-300 sm:text-xl md:text-2xl" style={{ fontSize: 'clamp(1.125rem, 3vw, 1.5rem)' }}>Data Scientist &amp; AI Engineer</p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8 md:text-lg" style={{ fontSize: 'clamp(0.875rem, 2.5vw, 1.125rem)' }}>
              Building AI-powered applications, machine learning solutions, and data-driven products that create business impact.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 sm:flex-wrap">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-2.5 text-sm font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-400 sm:px-6 sm:py-3"
              >
                View Projects
                <ArrowRight className="ml-2" size={18} />
              </a>
              <a
                href="AJAY_RATHORE_CV_Resume.pdf"
                download
                className="inline-flex items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-950/80 px-5 py-2.5 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary sm:px-6 sm:py-3"
              >
                Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-2xl bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800 sm:px-6 sm:py-3"
              >
                Contact
              </a>
            </div>
          </motion.div>
        </div>

        <div className="w-full lg:w-6/12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-sm rounded-3xl sm:rounded-[40px] bg-slate-950/80 p-4 sm:p-6 shadow-glow backdrop-blur-xl"
          >
            <div className="absolute left-4 top-4 sm:left-8 sm:top-8 h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-cyan-400/40 blur-xl" />
            <div className="absolute right-6 top-16 sm:right-10 sm:top-24 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-violet-400/25 blur-2xl" />
            <div className="absolute -left-6 bottom-10 sm:-left-8 sm:bottom-12 h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-emerald-400/20 blur-2xl" />
            <div className="absolute right-1 bottom-3 sm:right-2 sm:bottom-4 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-slate-200/10 blur-xl" />

            <div className="relative overflow-hidden rounded-2xl sm:rounded-[32px] border border-white/10 bg-slate-900/80 p-4 sm:p-6 shadow-soft">
              <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.15),_transparent_30%)]" />
              <div className="relative flex flex-col items-center gap-4 sm:gap-6 text-center">
                <div className="relative inline-flex h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 items-center justify-center rounded-full border border-white/10 bg-slate-950 shadow-[0_0_120px_rgba(56,189,248,0.18)]">
                  <img
                    src="/ajay-profile.jpeg"
                    alt="Ajay Rathore"
                    className="h-full w-full rounded-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.28em] text-slate-400">Focused expertise</p>
                  <h2 className="text-xl font-semibold text-slate-100 sm:text-2xl md:text-3xl" style={{ fontSize: 'clamp(1.25rem, 4vw, 1.875rem)' }}>Data, AI, and product-led analytics</h2>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-2">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/95 px-3 sm:px-4 py-3 sm:py-4 text-center shadow-soft"
                >
                  <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-slate-300">{tech}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
