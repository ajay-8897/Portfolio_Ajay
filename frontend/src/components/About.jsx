import { motion } from 'framer-motion';
import { Award, BarChart3, Sparkles, TrendingUp } from 'lucide-react';

const stats = [
  { label: 'AI Projects', value: '2' },
  { label: 'Data Projects', value: '18+' },
  { label: 'Certifications', value: '6' },
  { label: 'Technologies', value: '15+' },
];

const About = () => {
  return (
    <section id="about" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-full xl:max-w-[1400px]">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-10 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:flex-1">
            <p className="text-xs uppercase tracking-[0.28em] text-primary">About</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-100 sm:text-3xl md:text-4xl lg:text-5xl" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>Modern analytics leadership with machine intelligence.</h2>
          </div>
          <span className="section-divider hidden sm:inline-block" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="bg-glass rounded-2xl sm:rounded-3xl lg:rounded-[32px] p-5 sm:p-7 lg:p-8 shadow-soft"
          >
            <div className="flex items-center gap-3 sm:gap-4 text-primary">
              <Sparkles size={24} className="flex-shrink-0 sm:size-28" />
              <h3 className="text-lg font-semibold text-slate-100 sm:text-xl">Professional Summary</h3>
            </div>
            <p className="mt-4 sm:mt-6 text-sm text-slate-300 leading-7 sm:text-base sm:leading-8">
              I deliver AI-powered analytics and scalable data solutions for product, operations, and executive teams. My focus is on building robust machine learning workflows, intelligent dashboards, and ROI-driven reporting systems.
            </p>
            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              <div className="rounded-2xl sm:rounded-3xl border border-slate-700/70 bg-slate-950/70 p-4 sm:p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Experience Highlights</p>
                <p className="mt-2 sm:mt-3 text-sm text-slate-200 leading-6 sm:leading-7">
                  Delivered forecasting dashboards, automated BI pipelines, and generative AI concept experiences for stakeholders across finance, retail, and logistics.
                </p>
              </div>
              <div className="rounded-2xl sm:rounded-3xl border border-slate-700/70 bg-slate-950/70 p-4 sm:p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Key Achievements</p>
                <p className="mt-2 sm:mt-3 text-sm text-slate-200 leading-6 sm:leading-7">
                  Reduced manual reporting time, increased forecast accuracy, and translated analytical models into intuitive business tools.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl lg:rounded-[28px] border border-white/10 bg-slate-950/85 p-4 sm:p-6 shadow-soft"
              >
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl sm:rounded-3xl bg-slate-900/90 text-primary shadow-glow flex-shrink-0">
                  {index % 2 === 0 ? <Award size={20} className="sm:size-24" /> : <BarChart3 size={20} className="sm:size-24" />}
                </div>
                <div className="min-w-0">
                  <p className="text-2xl sm:text-3xl font-semibold text-slate-100">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
