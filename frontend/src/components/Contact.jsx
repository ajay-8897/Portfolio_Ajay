import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-full xl:max-w-[1400px]">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-10 sm:gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:flex-1">
            <p className="text-xs uppercase tracking-[0.28em] text-primary">Contact</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-100 sm:text-3xl md:text-4xl lg:text-5xl" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>Let&apos;s build your next analytics product.</h2>
          </div>
          <span className="section-divider hidden sm:inline-block" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl sm:rounded-3xl lg:rounded-[32px] bg-glass p-5 sm:p-8 shadow-soft"
          >
            <p className="text-sm sm:text-base text-slate-300 leading-7 sm:leading-8">
              I&apos;m available for Data Scientist, AI Engineer, and Machine Learning Engineer roles. Let&apos;s connect on projects that need strong analytics, predictive models, and product-led machine intelligence.
            </p>
            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-950/75 p-4 sm:p-5">
                <Mail className="text-primary flex-shrink-0 sm:size-20" size={18} />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-slate-400">Email</p>
                  <a href="mailto:aj2107684@gmail.com" className="text-sm sm:text-base text-slate-100 hover:text-primary break-all">
                    aj2107684@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-950/75 p-4 sm:p-5">
                <Linkedin className="text-primary flex-shrink-0 sm:size-20" size={18} />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-slate-400">LinkedIn</p>
                  <a href="https://linkedin.com/in/ajay-rathore-b14143170" target="_blank" rel="noreferrer" className="text-sm sm:text-base text-slate-100 hover:text-primary break-all">
                    linkedin.com/in/ajay-rathore-b14143170
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-950/75 p-4 sm:p-5">
                <Github className="text-primary flex-shrink-0 sm:size-20" size={18} />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-slate-400">GitHub</p>
                  <a href="#" className="text-sm sm:text-base text-slate-100 hover:text-primary">
                    github.com/ajay-rathore
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            action="mailto:aj2107684@gmail.com"
            method="POST"
            className="rounded-2xl sm:rounded-3xl lg:rounded-[32px] bg-glass p-5 sm:p-8 shadow-soft"
          >
            <div className="grid gap-4 sm:gap-5">
              <label className="space-y-2 text-xs sm:text-sm font-medium text-slate-200">
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="w-full rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 sm:px-5 py-3 text-xs sm:text-base text-slate-100 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  required
                />
              </label>
              <label className="space-y-2 text-xs sm:text-sm font-medium text-slate-200">
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 sm:px-5 py-3 text-xs sm:text-base text-slate-100 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  required
                />
              </label>
              <label className="space-y-2 text-xs sm:text-sm font-medium text-slate-200">
                Message
                <textarea
                  name="message"
                  rows="4"
                  className="w-full rounded-2xl sm:rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 sm:px-5 py-3 text-xs sm:text-base text-slate-100 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                  placeholder="Tell me about your project"
                  required
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 sm:mt-6 w-full sm:w-auto inline-flex items-center justify-center rounded-2xl sm:rounded-3xl bg-accent px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-slate-950 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-500"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
