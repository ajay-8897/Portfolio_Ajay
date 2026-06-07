import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Programming',
    skills: ['Python', 'SQL'],
  },
  {
    title: 'Data Science',
    skills: ['Machine Learning', 'Deep Learning', 'NLP', 'Statistics'],
  },
  {
    title: 'Visualization',
    skills: ['Power BI', 'Tableau', 'Excel'],
  },
  {
    title: 'AI & Development',
    skills: ['Generative AI', 'LangChain', 'FastAPI', 'MongoDB'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-full xl:max-w-[1400px]">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-10 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:flex-1">
            <p className="text-xs uppercase tracking-[0.28em] text-primary">Skills</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-100 sm:text-3xl md:text-4xl lg:text-5xl" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>Categorized skills for AI delivery.</h2>
          </div>
          <span className="section-divider hidden sm:inline-block" />
        </div>

        <div className="grid gap-4 sm:gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="rounded-2xl sm:rounded-3xl lg:rounded-[32px] border border-white/10 bg-glass p-5 sm:p-7 shadow-soft"
            >
              <h3 className="text-lg font-semibold text-slate-100 sm:text-xl">{group.title}</h3>
              <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="inline-flex rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-950/80 px-3 py-2 sm:px-4 text-xs sm:text-sm text-slate-200 transition hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
