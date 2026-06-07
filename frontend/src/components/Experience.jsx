import { motion } from 'framer-motion';
import { Clock3, ShieldCheck, TrendingUp } from 'lucide-react';

const timeline = [
  {
    role: 'Data Scientist Intern',
    company: 'BDreamz Global Solution',
    duration: 'Oct 2025 - Feb 2026',
    responsibilities: [
      'Built demand forecasting models for operational planning.',
      'Delivered validation dashboards for stakeholder review.',
      'Supported automated report delivery with SQL and Python.',
    ],
    tools: 'Power BI, Python, SQL, Statistical Analysis, Predictive Modeling, Machine Learning, Deep Learning',
  },
  {
    role: 'Data Analyst',
    company: 'Competent Synergies Pvt Ltd',
    duration: 'Jul 2023 - Jun 2024',
    responsibilities: [
      'Automated reporting workflows and dashboard refreshes.',
      'Created executive-level visualizations for performance tracking.',
      'Improved data reliability through ETL and quality checks.',
    ],
    tools: 'Power BI, SQL, Python, ETL',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-full xl:max-w-[1400px]">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-10 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:flex-1">
            <p className="text-xs uppercase tracking-[0.28em] text-primary">Experience</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-100 sm:text-3xl md:text-4xl lg:text-5xl" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>A data career built on impact.</h2>
          </div>
          <span className="section-divider hidden sm:inline-block" />
        </div>

        <div className="relative border-l border-slate-700/70 pl-5 sm:pl-8 before:absolute before:left-0 before:top-0 before:h-full before:w-0.5 sm:before:w-1 before:bg-gradient-to-b from-primary via-slate-400 to-transparent">
          {timeline.map((item, index) => (
            <motion.article
              key={item.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="relative mb-8 sm:mb-12 rounded-2xl sm:rounded-3xl lg:rounded-[32px] bg-glass p-5 sm:p-8 shadow-soft"
            >
              <div className="absolute left-[-22px] sm:left-[-28px] top-5 sm:top-6 h-5 w-5 sm:h-6 sm:w-6 rounded-full border border-slate-700/80 bg-background shadow-glow" />
              <div className="flex flex-col gap-2 sm:gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-semibold text-slate-100">{item.role}</p>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-slate-400 truncate">{item.company}</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-3 sm:px-4 py-1.5 sm:py-2 text-xs uppercase tracking-[0.24em] text-slate-300 flex-shrink-0">
                  <Clock3 size={14} className="sm:size-16" /> {item.duration}
                </div>
              </div>
              <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-3 text-sm text-slate-300">
                {item.responsibilities.map((line) => (
                  <li key={line} className="flex items-start gap-2 sm:gap-3">
                    <span className="mt-1.5 block h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span className="text-xs sm:text-sm leading-6">{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 sm:mt-6 grid gap-2 sm:gap-3 grid-cols-1 sm:grid-cols-3">
                <div className="rounded-2xl sm:rounded-3xl bg-slate-950/80 p-3 sm:p-4 text-xs sm:text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Outcome</p>
                  <p className="mt-1 sm:mt-2 font-semibold text-slate-100 text-xs sm:text-sm">Forecast accuracy improved</p>
                </div>
                <div className="rounded-2xl sm:rounded-3xl bg-slate-950/80 p-3 sm:p-4 text-xs sm:text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Tools</p>
                  <p className="mt-1 sm:mt-2 font-semibold text-slate-100 text-xs sm:text-sm line-clamp-2">{item.tools}</p>
                </div>
                <div className="rounded-2xl sm:rounded-3xl bg-slate-950/80 p-3 sm:p-4 text-xs sm:text-sm text-slate-200">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Focus</p>
                  <p className="mt-1 sm:mt-2 font-semibold text-slate-100 text-xs sm:text-sm">Automation & Insights</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
