import { motion } from 'framer-motion';
import { Github } from 'lucide-react';

const projects = [
  {
    title: 'Forecasting Operations Dashboard',
    description: 'Scalable Power BI dashboard for inventory planning, demand forecasting, and executive KPI monitoring.',
    tags: ['Power BI', 'Python', 'SQL'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'AI-Driven Sales Insights',
    description: 'Machine learning pipeline synthesizing sales, customer, and product data to surface actionable growth levers.',
    tags: ['ML', 'SQL', 'Streamlit'],
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Operational Reporting Platform',
    description: 'Automated ETL and reporting solution with dashboards built for performance review and operational efficiency.',
    tags: ['Python', 'FastAPI', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-full xl:max-w-[1400px]">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-10 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:flex-1">
            <p className="text-xs uppercase tracking-[0.28em] text-primary">Projects</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-100 sm:text-3xl md:text-4xl lg:text-5xl" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>Premium analytics product work.</h2>
          </div>
          <span className="section-divider hidden sm:inline-block" />
        </div>

        <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group overflow-hidden rounded-2xl sm:rounded-3xl lg:rounded-[32px] border border-white/10 bg-glass shadow-soft"
            >
              <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 overflow-hidden">
                <img src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <span className="absolute left-3 sm:left-5 top-3 sm:top-5 rounded-full bg-primary/15 px-3 sm:px-4 py-1.5 sm:py-2 text-xs uppercase tracking-[0.24em] text-primary backdrop-blur-sm">
                  Featured
                </span>
              </div>
              <div className="p-5 sm:p-7">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-100">{project.title}</h3>
                <p className="mt-3 sm:mt-4 text-sm text-slate-300 leading-6 sm:leading-7">{project.description}</p>
                <div className="mt-4 sm:mt-5 flex flex-wrap gap-2 sm:gap-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs uppercase tracking-[0.24em] text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-3">
                  <a
                    href="#"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-cyan-400"
                  >
                    <Github size={14} className="sm:size-16" /> GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
